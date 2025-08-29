<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTodoRequest;
use App\Http\Requests\UpdateTodoRequest;
use App\Models\Todo;
use App\Models\TodoCategory;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class TodoController extends Controller
{
    public function __construct()
    {
        // Middleware is now handled in routes or via attributes in Laravel 12
        // $this->middleware('auth');
        // $this->middleware('permission:view todos')->only(['index', 'show']);
        // $this->middleware('permission:create todos')->only(['create', 'store']);
        // $this->middleware('permission:edit todos')->only(['edit', 'update', 'toggle']);
        // $this->middleware('permission:delete todos')->only(['destroy']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): InertiaResponse|JsonResponse
    {
        $user = Auth::user();
        $query = $user->todos()->with(['category']);

        // Apply filters
        if ($request->filled('search')) {
            $query->search($request->search);
        }

        if ($request->filled('status')) {
            if ($request->status === 'completed') {
                $query->completed();
            } elseif ($request->status === 'pending') {
                $query->pending();
            } elseif ($request->status === 'overdue') {
                $query->overdue();
            }
        }

        if ($request->filled('priority')) {
            $query->byPriority($request->priority);
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Apply sorting
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');

        if ($sortBy === 'priority') {
            $query->orderByPriority();
        } else {
            $query->orderBy($sortBy, $sortOrder);
        }

        $todos = $query->paginate(15)->withQueryString();

        // If it's an API request, return JSON
        if ($request->expectsJson()) {
            return response()->json($todos);
        }

        // Get user's categories for filter dropdown
        $categories = $user->todoCategories()->ordered()->get();

        // Get statistics
        $stats = [
            'total' => $user->todos()->count(),
            'completed' => $user->completedTodos()->count(),
            'pending' => $user->pendingTodos()->count(),
            'overdue' => $user->todos()->overdue()->count(),
            'due_today' => $user->todos()->dueToday()->count(),
        ];

        return Inertia::render('Todos/Index', [
            'todos' => $todos,
            'categories' => $categories,
            'stats' => $stats,
            'filters' => $request->only(['search', 'status', 'priority', 'category_id', 'sort_by', 'sort_order']),
            'priorities' => Todo::PRIORITIES,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): InertiaResponse
    {
        $categories = Auth::user()->todoCategories()->ordered()->get();

        return Inertia::render('Todos/Create', [
            'categories' => $categories,
            'priorities' => Todo::PRIORITIES,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTodoRequest $request): JsonResponse
    {
        $todo = Auth::user()->todos()->create($request->validated());
        $todo->load('category');

        return response()->json([
            'message' => 'Todo created successfully!',
            'todo' => $todo,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Todo $todo): InertiaResponse|JsonResponse
    {
        $this->authorize('view', $todo);

        $todo->load('category');

        if (request()->expectsJson()) {
            return response()->json($todo);
        }

        return Inertia::render('Todos/Show', [
            'todo' => $todo,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Todo $todo): InertiaResponse
    {
        $this->authorize('update', $todo);

        $categories = Auth::user()->todoCategories()->ordered()->get();

        return Inertia::render('Todos/Edit', [
            'todo' => $todo,
            'categories' => $categories,
            'priorities' => Todo::PRIORITIES,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTodoRequest $request, Todo $todo): JsonResponse
    {
        $this->authorize('update', $todo);

        $todo->update($request->validated());
        $todo->load('category');

        return response()->json([
            'message' => 'Todo updated successfully!',
            'todo' => $todo,
        ]);
    }

    /**
     * Toggle the completion status of the todo.
     */
    public function toggle(Todo $todo): JsonResponse
    {
        $this->authorize('update', $todo);

        $todo->toggleCompletion();
        $todo->load('category');

        return response()->json([
            'message' => $todo->is_completed ? 'Todo marked as completed!' : 'Todo marked as pending!',
            'todo' => $todo,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Todo $todo): JsonResponse
    {
        $this->authorize('delete', $todo);

        $todo->delete();

        return response()->json([
            'message' => 'Todo deleted successfully!',
        ]);
    }

    /**
     * Bulk operations on todos.
     */
    public function bulk(Request $request): JsonResponse
    {
        $request->validate([
            'action' => 'required|in:complete,incomplete,delete',
            'todo_ids' => 'required|array',
            'todo_ids.*' => 'exists:todos,id',
        ]);

        $user = Auth::user();
        $todos = $user->todos()->whereIn('id', $request->todo_ids);

        switch ($request->action) {
            case 'complete':
                $todos->update(['is_completed' => true, 'completed_at' => now()]);
                $message = 'Selected todos marked as completed!';
                break;
            case 'incomplete':
                $todos->update(['is_completed' => false, 'completed_at' => null]);
                $message = 'Selected todos marked as pending!';
                break;
            case 'delete':
                $todos->delete();
                $message = 'Selected todos deleted successfully!';
                break;
        }

        return response()->json(['message' => $message]);
    }
}
