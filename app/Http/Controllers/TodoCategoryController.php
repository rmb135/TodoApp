<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTodoCategoryRequest;
use App\Http\Requests\UpdateTodoCategoryRequest;
use App\Models\TodoCategory;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class TodoCategoryController extends Controller
{
    public function __construct()
    {
        // Middleware is now handled in routes or via attributes in Laravel 12
        // $this->middleware('auth');
        // $this->middleware('permission:view categories')->only(['index', 'show']);
        // $this->middleware('permission:create categories')->only(['create', 'store']);
        // $this->middleware('permission:edit categories')->only(['edit', 'update']);
        // $this->middleware('permission:delete categories')->only(['destroy']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): InertiaResponse|JsonResponse
    {
        $user = Auth::user();
        $categories = $user->todoCategories()
            ->withCount(['todos', 'pendingTodos', 'completedTodos'])
            ->ordered()
            ->get();

        if ($request->expectsJson()) {
            return response()->json($categories);
        }

        return Inertia::render('Categories/Index', [
            'categories' => $categories,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): InertiaResponse
    {
        return Inertia::render('Categories/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTodoCategoryRequest $request): JsonResponse
    {
        $validated = $request->validated();
        
        if (!isset($validated['sort_order'])) {
            $validated['sort_order'] = Auth::user()->todoCategories()->max('sort_order') + 1;
        }

        $category = TodoCategory::create($validated);

        return response()->json([
            'message' => 'Category created successfully!',
            'category' => $category,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(TodoCategory $todoCategory): InertiaResponse|JsonResponse
    {
        $this->authorize('view', $todoCategory);

        $todoCategory->loadCount(['todos', 'pendingTodos', 'completedTodos']);
        $todoCategory->load(['todos' => function ($query) {
            $query->latest()->take(10);
        }]);

        if (request()->expectsJson()) {
            return response()->json($todoCategory);
        }

        return Inertia::render('Categories/Show', [
            'category' => $todoCategory,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(TodoCategory $todoCategory): InertiaResponse
    {
        $this->authorize('update', $todoCategory);

        return Inertia::render('Categories/Edit', [
            'category' => $todoCategory,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTodoCategoryRequest $request, TodoCategory $todoCategory): JsonResponse
    {
        $validated = $request->validated();

        $todoCategory->update($validated);

        return response()->json([
            'message' => 'Category updated successfully!',
            'category' => $todoCategory,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TodoCategory $todoCategory): JsonResponse
    {
        $this->authorize('delete', $todoCategory);

        // Use the model method to safely delete and reassign todos
        $todoCategory->deleteWithTodoReassignment();

        return response()->json([
            'message' => 'Category deleted successfully! Associated todos have been moved to uncategorized.',
        ]);
    }

    /**
     * Reorder categories.
     */
    public function reorder(Request $request): JsonResponse
    {
        $request->validate([
            'categories' => 'required|array',
            'categories.*.id' => 'required|exists:todo_categories,id',
            'categories.*.sort_order' => 'required|integer|min:0',
        ]);

        $user = Auth::user();
        
        foreach ($request->categories as $categoryData) {
            $category = $user->todoCategories()->find($categoryData['id']);
            if ($category) {
                $category->update(['sort_order' => $categoryData['sort_order']]);
            }
        }

        return response()->json([
            'message' => 'Categories reordered successfully!',
        ]);
    }
}
