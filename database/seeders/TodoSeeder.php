<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\TodoCategory;
use App\Models\Todo;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class TodoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create demo users
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@todoapp.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $regularUser = User::firstOrCreate(
            ['email' => 'user@todoapp.com'],
            [
                'name' => 'Demo User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // Assign roles
        $adminRole = Role::where('name', 'admin')->first();
        $userRole = Role::where('name', 'user')->first();

        if ($adminRole && !$adminUser->hasRole('admin')) {
            $adminUser->assignRole($adminRole);
        }

        if ($userRole && !$regularUser->hasRole('user')) {
            $regularUser->assignRole($userRole);
        }

        // Create categories for admin user
        $workCategory = TodoCategory::firstOrCreate(
            [
                'user_id' => $adminUser->id,
                'name' => 'Work'
            ],
            [
                'description' => 'Work-related tasks and projects',
                'color' => '#3B82F6',
                'sort_order' => 1,
            ]
        );

        $personalCategory = TodoCategory::firstOrCreate(
            [
                'user_id' => $adminUser->id,
                'name' => 'Personal'
            ],
            [
                'description' => 'Personal tasks and reminders',
                'color' => '#10B981',
                'sort_order' => 2,
            ]
        );

        $urgentCategory = TodoCategory::firstOrCreate(
            [
                'user_id' => $adminUser->id,
                'name' => 'Urgent'
            ],
            [
                'description' => 'High priority and urgent tasks',
                'color' => '#EF4444',
                'sort_order' => 3,
            ]
        );

        $adminCategories = [$workCategory, $personalCategory, $urgentCategory];

        // Create additional categories for admin only if they don't exist
        $existingAdminCategories = $adminUser->todoCategories()->count();
        if ($existingAdminCategories < 6) {
            $additionalAdminCategories = TodoCategory::factory()
                ->count(min(3, 6 - $existingAdminCategories))
                ->forUser($adminUser)
                ->create();
            $allAdminCategories = collect($adminCategories)->merge($additionalAdminCategories);
        } else {
            $allAdminCategories = collect($adminCategories);
        }

        // Create todos for admin user only if they don't exist
        foreach ($allAdminCategories as $category) {
            $existingTodos = $category->todos()->count();
            if ($existingTodos < 3) {
                // Create 3-5 todos per category
                Todo::factory()
                    ->count(rand(3, 5))
                    ->inCategory($category)
                    ->create();
            }
        }

        // Create some uncategorized todos for admin
        Todo::factory()
            ->count(5)
            ->forUser($adminUser)
            ->create(['category_id' => null]);

        // Create specific demo todos for admin to showcase features
        Todo::factory()
            ->forUser($adminUser)
            ->highPriority()
            ->overdue()
            ->create([
                'title' => 'Complete quarterly report',
                'description' => 'Finish the Q4 financial report and submit to management',
                'tags' => ['urgent', 'report', 'management'],
            ]);

        Todo::factory()
            ->forUser($adminUser)
            ->dueToday()
            ->mediumPriority()
            ->create([
                'title' => 'Team standup meeting',
                'description' => 'Daily standup with the development team',
                'tags' => ['meeting', 'daily'],
            ]);

        Todo::factory()
            ->forUser($adminUser)
            ->completed()
            ->lowPriority()
            ->create([
                'title' => 'Update project documentation',
                'description' => 'Add new API endpoints to the documentation',
                'tags' => ['documentation', 'api'],
            ]);

        // Create categories for regular user
        $personalUserCategory = TodoCategory::firstOrCreate(
            [
                'user_id' => $regularUser->id,
                'name' => 'Personal'
            ],
            [
                'description' => 'Personal tasks and reminders',
                'color' => '#10B981',
                'sort_order' => 1,
            ]
        );

        $shoppingCategory = TodoCategory::firstOrCreate(
            [
                'user_id' => $regularUser->id,
                'name' => 'Shopping'
            ],
            [
                'description' => 'Shopping lists and errands',
                'color' => '#F59E0B',
                'sort_order' => 2,
            ]
        );

        $userCategories = [$personalUserCategory, $shoppingCategory];

        // Create additional categories for regular user only if needed
        $existingUserCategories = $regularUser->todoCategories()->count();
        if ($existingUserCategories < 4) {
            $additionalUserCategories = TodoCategory::factory()
                ->count(min(2, 4 - $existingUserCategories))
                ->forUser($regularUser)
                ->create();
            $allUserCategories = collect($userCategories)->merge($additionalUserCategories);
        } else {
            $allUserCategories = collect($userCategories);
        }

        // Create todos for regular user only if they don't exist
        foreach ($allUserCategories as $category) {
            $existingTodos = $category->todos()->count();
            if ($existingTodos < 3) {
                // Create 2-4 todos per category
                Todo::factory()
                    ->count(rand(2, 4))
                    ->inCategory($category)
                    ->create();
            }
        }

        // Create some uncategorized todos for regular user
        Todo::factory()
            ->count(3)
            ->forUser($regularUser)
            ->create(['category_id' => null]);

        // Create specific demo todos for regular user
        Todo::factory()
            ->forUser($regularUser)
            ->dueThisWeek()
            ->highPriority()
            ->create([
                'title' => 'Buy groceries',
                'description' => 'Get milk, bread, eggs, and fruits',
                'tags' => ['shopping', 'food'],
            ]);

        Todo::factory()
            ->forUser($regularUser)
            ->completed()
            ->mediumPriority()
            ->create([
                'title' => 'Call dentist for appointment',
                'description' => 'Schedule a routine cleaning appointment',
                'tags' => ['health', 'appointment'],
            ]);

        $this->command->info('Created demo users and sample data:');
        $this->command->info('Admin: admin@todoapp.com / password');
        $this->command->info('User: user@todoapp.com / password');
        $this->command->info(sprintf('Total todos created: %d', Todo::count()));
        $this->command->info(sprintf('Total categories created: %d', TodoCategory::count()));
    }
}
