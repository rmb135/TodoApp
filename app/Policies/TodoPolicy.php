<?php

namespace App\Policies;

use App\Models\Todo;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class TodoPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->can('view todos');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Todo $todo): bool
    {
        // Users can only view their own todos, unless they're admin or have manage todos permission
        return $user->can('view todos') && 
               ($todo->user_id === $user->id || $user->can('manage todos'));
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->can('create todos');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Todo $todo): bool
    {
        // Users can only update their own todos, unless they're admin or have manage todos permission
        return $user->can('edit todos') && 
               ($todo->user_id === $user->id || $user->can('manage todos'));
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Todo $todo): bool
    {
        // Users can only delete their own todos, unless they're admin or have manage todos permission
        return $user->can('delete todos') && 
               ($todo->user_id === $user->id || $user->can('manage todos'));
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Todo $todo): bool
    {
        return $user->can('manage todos');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Todo $todo): bool
    {
        return $user->can('manage todos');
    }
}
