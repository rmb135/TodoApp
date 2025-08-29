<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Carbon\Carbon;

class Todo extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'category_id',
        'title',
        'description',
        'is_completed',
        'priority',
        'due_date',
        'completed_at',
        'tags',
        'sort_order',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_completed' => 'boolean',
        'due_date' => 'datetime',
        'completed_at' => 'datetime',
        'tags' => 'array',
        'sort_order' => 'integer',
    ];

    /**
     * The priority levels available.
     */
    public const PRIORITIES = [
        'low' => 'Low',
        'medium' => 'Medium',
        'high' => 'High',
    ];

    /**
     * Get the user that owns the todo.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the category that owns the todo.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(TodoCategory::class, 'category_id');
    }

    /**
     * Scope a query to only include completed todos.
     */
    public function scopeCompleted(Builder $query): void
    {
        $query->where('is_completed', true);
    }

    /**
     * Scope a query to only include pending todos.
     */
    public function scopePending(Builder $query): void
    {
        $query->where('is_completed', false);
    }

    /**
     * Scope a query to only include todos with specific priority.
     */
    public function scopeByPriority(Builder $query, string $priority): void
    {
        $query->where('priority', $priority);
    }

    /**
     * Scope a query to only include overdue todos.
     */
    public function scopeOverdue(Builder $query): void
    {
        $query->where('due_date', '<', now())
              ->where('is_completed', false);
    }

    /**
     * Scope a query to only include todos due today.
     */
    public function scopeDueToday(Builder $query): void
    {
        $query->whereDate('due_date', today())
              ->where('is_completed', false);
    }

    /**
     * Scope a query to filter by search term.
     */
    public function scopeSearch(Builder $query, string $search): void
    {
        $query->where(function ($q) use ($search) {
            $q->where('title', 'like', "%{$search}%")
              ->orWhere('description', 'like', "%{$search}%")
              ->orWhereJsonContains('tags', $search);
        });
    }

    /**
     * Scope a query to order by priority.
     */
    public function scopeOrderByPriority(Builder $query): void
    {
        $query->orderByRaw("FIELD(priority, 'high', 'medium', 'low')");
    }

    /**
     * Mark the todo as completed.
     */
    public function markAsCompleted(): bool
    {
        return $this->update([
            'is_completed' => true,
            'completed_at' => now(),
        ]);
    }

    /**
     * Mark the todo as pending.
     */
    public function markAsPending(): bool
    {
        return $this->update([
            'is_completed' => false,
            'completed_at' => null,
        ]);
    }

    /**
     * Toggle the completion status.
     */
    public function toggleCompletion(): bool
    {
        return $this->is_completed ? $this->markAsPending() : $this->markAsCompleted();
    }

    /**
     * Check if the todo is overdue.
     */
    public function isOverdue(): bool
    {
        return $this->due_date && $this->due_date->isPast() && !$this->is_completed;
    }

    /**
     * Check if the todo is due today.
     */
    public function isDueToday(): bool
    {
        return $this->due_date && $this->due_date->isToday() && !$this->is_completed;
    }

    /**
     * Get the priority color.
     */
    protected function priorityColor(): Attribute
    {
        return Attribute::make(
            get: fn () => match($this->priority) {
                'high' => 'text-red-600 bg-red-100',
                'medium' => 'text-yellow-600 bg-yellow-100',
                'low' => 'text-green-600 bg-green-100',
                default => 'text-gray-600 bg-gray-100',
            }
        );
    }

    /**
     * Get the status color.
     */
    protected function statusColor(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->is_completed 
                ? 'text-green-600 bg-green-100'
                : ($this->isOverdue() ? 'text-red-600 bg-red-100' : 'text-blue-600 bg-blue-100')
        );
    }

    /**
     * Get formatted due date.
     */
    protected function formattedDueDate(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->due_date ? $this->due_date->format('M j, Y g:i A') : null
        );
    }

    /**
     * Get human readable due date.
     */
    protected function dueDateForHumans(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->due_date ? $this->due_date->diffForHumans() : null
        );
    }
}
