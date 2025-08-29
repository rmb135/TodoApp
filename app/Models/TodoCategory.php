<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Builder;

class TodoCategory extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'name',
        'color',
        'description',
        'sort_order',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'sort_order' => 'integer',
    ];

    /**
     * Get the user that owns the category.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get all todos in this category.
     */
    public function todos(): HasMany
    {
        return $this->hasMany(Todo::class, 'category_id');
    }

    /**
     * Get pending todos in this category.
     */
    public function pendingTodos(): HasMany
    {
        return $this->todos()->where('is_completed', false);
    }

    /**
     * Get completed todos in this category.
     */
    public function completedTodos(): HasMany
    {
        return $this->todos()->where('is_completed', true);
    }

    /**
     * Scope a query to order by sort order.
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderBy('name');
    }

    /**
     * Get the total count of todos in this category.
     */
    public function getTotalTodosAttribute(): int
    {
        return $this->todos()->count();
    }

    /**
     * Get the count of pending todos in this category.
     */
    public function getPendingTodosCountAttribute(): int
    {
        return $this->pendingTodos()->count();
    }

    /**
     * Get the count of completed todos in this category.
     */
    public function getCompletedTodosCountAttribute(): int
    {
        return $this->completedTodos()->count();
    }

    /**
     * Get the completion percentage for this category.
     */
    public function getCompletionPercentageAttribute(): float
    {
        $total = $this->total_todos;
        if ($total === 0) {
            return 0;
        }
        
        return round(($this->completed_todos_count / $total) * 100, 1);
    }

    /**
     * Delete category and reassign todos to default.
     */
    public function deleteWithTodoReassignment(): bool
    {
        // Set all todos in this category to have no category
        $this->todos()->update(['category_id' => null]);
        
        return $this->delete();
    }
}
