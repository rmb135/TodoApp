<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function __construct()
    {
        // $this->middleware('auth');
        // $this->middleware('permission:view dashboard');
    }

    /**
     * Display the main dashboard.
     */
    public function index(): InertiaResponse
    {
        $user = Auth::user();
        
        // Get basic statistics
        $stats = [
            'total_todos' => $user->todos()->count(),
            'completed_todos' => $user->completedTodos()->count(),
            'pending_todos' => $user->pendingTodos()->count(),
            'overdue_todos' => $user->todos()->overdue()->count(),
            'due_today' => $user->todos()->dueToday()->count(),
            'high_priority_pending' => $user->pendingTodos()->byPriority('high')->count(),
            'total_categories' => $user->todoCategories()->count(),
        ];

        // Calculate completion rate
        $stats['completion_rate'] = $stats['total_todos'] > 0 
            ? round(($stats['completed_todos'] / $stats['total_todos']) * 100, 1)
            : 0;

        // Get recent todos (last 10)
        $recentTodos = $user->todos()
            ->with('category')
            ->latest()
            ->take(10)
            ->get();

        // Get upcoming todos (next 7 days)
        $upcomingTodos = $user->todos()
            ->with('category')
            ->where('is_completed', false)
            ->whereBetween('due_date', [now(), now()->addDays(7)])
            ->orderBy('due_date')
            ->take(10)
            ->get();

        // Get overdue todos
        $overdueTodos = $user->todos()
            ->with('category')
            ->overdue()
            ->orderBy('due_date')
            ->take(10)
            ->get();

        // Get todos by priority distribution
        $priorityDistribution = [
            'high' => $user->pendingTodos()->byPriority('high')->count(),
            'medium' => $user->pendingTodos()->byPriority('medium')->count(),
            'low' => $user->pendingTodos()->byPriority('low')->count(),
        ];

        // Get todos by category
        $categoryStats = $user->todoCategories()
            ->withCount(['todos', 'pendingTodos', 'completedTodos'])
            ->orderBy('pending_todos_count', 'desc')
            ->take(5)
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'color' => $category->color,
                    'total' => $category->todos_count,
                    'pending' => $category->pending_todos_count,
                    'completed' => $category->completed_todos_count,
                    'completion_rate' => $category->todos_count > 0 
                        ? round(($category->completed_todos_count / $category->todos_count) * 100, 1)
                        : 0,
                ];
            });

        // Get activity data for the last 7 days
        $activityData = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = now()->subDays($i);
            $activityData[] = [
                'date' => $date->format('Y-m-d'),
                'day' => $date->format('M j'),
                'created' => $user->todos()->whereDate('created_at', $date)->count(),
                'completed' => $user->todos()->whereDate('completed_at', $date)->count(),
            ];
        }

        // Get productivity insights
        $insights = $this->getProductivityInsights($user, $stats);

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recentTodos' => $recentTodos,
            'upcomingTodos' => $upcomingTodos,
            'overdueTodos' => $overdueTodos,
            'priorityDistribution' => $priorityDistribution,
            'categoryStats' => $categoryStats,
            'activityData' => $activityData,
            'insights' => $insights,
        ]);
    }

    /**
     * Get productivity insights for the user.
     */
    private function getProductivityInsights($user, $stats): array
    {
        $insights = [];

        // Completion rate insight
        if ($stats['completion_rate'] >= 80) {
            $insights[] = [
                'type' => 'success',
                'icon' => 'CheckCircleIcon',
                'title' => 'Great Progress!',
                'message' => "You have a {$stats['completion_rate']}% completion rate. Keep up the excellent work!",
            ];
        } elseif ($stats['completion_rate'] < 50) {
            $insights[] = [
                'type' => 'warning',
                'icon' => 'ExclamationTriangleIcon',
                'title' => 'Room for Improvement',
                'message' => "Your completion rate is {$stats['completion_rate']}%. Consider breaking down large tasks into smaller ones.",
            ];
        }

        // Overdue todos insight
        if ($stats['overdue_todos'] > 0) {
            $insights[] = [
                'type' => 'danger',
                'icon' => 'ClockIcon',
                'title' => 'Overdue Tasks',
                'message' => "You have {$stats['overdue_todos']} overdue task(s). Consider prioritizing these items.",
            ];
        }

        // Due today insight
        if ($stats['due_today'] > 0) {
            $insights[] = [
                'type' => 'info',
                'icon' => 'CalendarIcon',
                'title' => 'Today\'s Focus',
                'message' => "You have {$stats['due_today']} task(s) due today. You can do this!",
            ];
        }

        // High priority insight
        if ($stats['high_priority_pending'] > 5) {
            $insights[] = [
                'type' => 'warning',
                'icon' => 'FireIcon',
                'title' => 'Too Many High Priority Tasks',
                'message' => "You have {$stats['high_priority_pending']} high priority tasks. Consider re-evaluating priorities.",
            ];
        }

        // No categories insight
        if ($stats['total_categories'] === 0 && $stats['total_todos'] > 5) {
            $insights[] = [
                'type' => 'info',
                'icon' => 'FolderIcon',
                'title' => 'Organize with Categories',
                'message' => 'Create categories to better organize your todos and improve productivity.',
            ];
        }

        return $insights;
    }
}
