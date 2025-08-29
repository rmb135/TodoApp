<?php

namespace Database\Factories;

use App\Models\Todo;
use App\Models\User;
use App\Models\TodoCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Carbon\Carbon;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Todo>
 */
class TodoFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Todo::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $priorities = ['low', 'medium', 'high'];
        $taskTypes = [
            'Complete project proposal',
            'Review meeting notes',
            'Update documentation',
            'Fix bug in application',
            'Prepare presentation slides',
            'Call client for follow-up',
            'Research new technologies',
            'Organize team meeting',
            'Test new features',
            'Write unit tests',
            'Review code changes',
            'Update database schema',
            'Plan next sprint',
            'Create user stories',
            'Design new UI components',
        ];

        $tags = [
            'urgent', 'important', 'low-priority', 'meeting', 'research',
            'development', 'testing', 'documentation', 'client', 'internal',
            'bug', 'feature', 'improvement', 'review', 'planning',
        ];

        $isCompleted = $this->faker->boolean(30); // 30% chance of being completed
        
        return [
            'title' => $this->faker->randomElement($taskTypes),
            'description' => $this->faker->optional(0.8)->paragraph(2),
            'priority' => $this->faker->randomElement($priorities),
            'is_completed' => $isCompleted,
            'completed_at' => $isCompleted ? $this->faker->dateTimeBetween('-1 month', 'now') : null,
            'due_date' => $this->faker->optional(0.6)->dateTimeBetween('now', '+2 months'),
            'tags' => $this->faker->optional(0.5)->randomElements($tags, $this->faker->numberBetween(1, 4)),
            'sort_order' => $this->faker->numberBetween(0, 999),
        ];
    }

    /**
     * Indicate that the todo belongs to a specific user.
     */
    public function forUser(User $user): static
    {
        return $this->state(fn (array $attributes) => [
            'user_id' => $user->id,
        ]);
    }

    /**
     * Indicate that the todo belongs to a specific category.
     */
    public function inCategory(TodoCategory $category): static
    {
        return $this->state(fn (array $attributes) => [
            'category_id' => $category->id,
            'user_id' => $category->user_id, // Ensure same user
        ]);
    }

    /**
     * Create a completed todo.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_completed' => true,
            'completed_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
        ]);
    }

    /**
     * Create a pending todo.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_completed' => false,
            'completed_at' => null,
        ]);
    }

    /**
     * Create a high priority todo.
     */
    public function highPriority(): static
    {
        return $this->state(fn (array $attributes) => [
            'priority' => 'high',
        ]);
    }

    /**
     * Create a medium priority todo.
     */
    public function mediumPriority(): static
    {
        return $this->state(fn (array $attributes) => [
            'priority' => 'medium',
        ]);
    }

    /**
     * Create a low priority todo.
     */
    public function lowPriority(): static
    {
        return $this->state(fn (array $attributes) => [
            'priority' => 'low',
        ]);
    }

    /**
     * Create an overdue todo.
     */
    public function overdue(): static
    {
        return $this->state(fn (array $attributes) => [
            'due_date' => $this->faker->dateTimeBetween('-1 month', '-1 day'),
            'is_completed' => false,
            'completed_at' => null,
        ]);
    }

    /**
     * Create a todo due today.
     */
    public function dueToday(): static
    {
        return $this->state(fn (array $attributes) => [
            'due_date' => Carbon::today()->addHours($this->faker->numberBetween(9, 18)),
        ]);
    }

    /**
     * Create a todo due this week.
     */
    public function dueThisWeek(): static
    {
        return $this->state(fn (array $attributes) => [
            'due_date' => $this->faker->dateTimeBetween('now', '+1 week'),
        ]);
    }
}
