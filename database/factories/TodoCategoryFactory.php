<?php

namespace Database\Factories;

use App\Models\TodoCategory;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TodoCategory>
 */
class TodoCategoryFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = TodoCategory::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $colors = [
            '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
            '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
            '#14B8A6', '#F43F5E', '#9333EA', '#0891B2', '#DC2626',
        ];

        $categoryNames = [
            'Work', 'Personal', 'Urgent', 'Health', 'Learning',
            'Shopping', 'Travel', 'Home', 'Finance', 'Family',
            'Fitness', 'Projects', 'Goals', 'Ideas', 'Research',
        ];

        return [
            'name' => $this->faker->unique()->randomElement($categoryNames),
            'description' => $this->faker->optional(0.7)->sentence(10),
            'color' => $this->faker->randomElement($colors),
            'sort_order' => $this->faker->numberBetween(0, 99),
        ];
    }

    /**
     * Indicate that the category belongs to a specific user.
     */
    public function forUser(User $user): static
    {
        return $this->state(fn (array $attributes) => [
            'user_id' => $user->id,
        ]);
    }

    /**
     * Create a category with a specific color.
     */
    public function withColor(string $color): static
    {
        return $this->state(fn (array $attributes) => [
            'color' => $color,
        ]);
    }

    /**
     * Create a work-related category.
     */
    public function work(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Work',
            'description' => 'Work-related tasks and projects',
            'color' => '#3B82F6',
        ]);
    }

    /**
     * Create a personal category.
     */
    public function personal(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Personal',
            'description' => 'Personal tasks and reminders',
            'color' => '#10B981',
        ]);
    }

    /**
     * Create an urgent category.
     */
    public function urgent(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Urgent',
            'description' => 'High priority and urgent tasks',
            'color' => '#EF4444',
        ]);
    }
}
