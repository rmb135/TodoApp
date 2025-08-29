<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\TodoController;
use App\Http\Controllers\TodoCategoryController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Dashboard route using controller
Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Profile routes
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Todo routes
    Route::resource('todos', TodoController::class);
    Route::post('todos/{todo}/toggle', [TodoController::class, 'toggle'])->name('todos.toggle');
    Route::post('todos/bulk', [TodoController::class, 'bulk'])->name('todos.bulk')->middleware('rate.limit:bulk');

    // Todo Category routes
    Route::resource('categories', TodoCategoryController::class, [
        'parameters' => ['categories' => 'todoCategory']
    ]);
    Route::post('categories/reorder', [TodoCategoryController::class, 'reorder'])->name('categories.reorder');
});

// API routes for AJAX requests
Route::middleware(['auth:sanctum', 'rate.limit:api'])->prefix('api')->group(function () {
    Route::get('todos', [TodoController::class, 'index']);
    Route::post('todos', [TodoController::class, 'store']);
    Route::get('todos/{todo}', [TodoController::class, 'show']);
    Route::put('todos/{todo}', [TodoController::class, 'update']);
    Route::delete('todos/{todo}', [TodoController::class, 'destroy']);
    Route::post('todos/{todo}/toggle', [TodoController::class, 'toggle']);
    Route::post('todos/bulk', [TodoController::class, 'bulk']);

    Route::get('categories', [TodoCategoryController::class, 'index']);
    Route::post('categories', [TodoCategoryController::class, 'store']);
    Route::get('categories/{todoCategory}', [TodoCategoryController::class, 'show']);
    Route::put('categories/{todoCategory}', [TodoCategoryController::class, 'update']);
    Route::delete('categories/{todoCategory}', [TodoCategoryController::class, 'destroy']);
    Route::post('categories/reorder', [TodoCategoryController::class, 'reorder']);
});

require __DIR__.'/auth.php';
