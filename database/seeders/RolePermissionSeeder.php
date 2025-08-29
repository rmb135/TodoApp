<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create permissions
        $permissions = [
            // Todo permissions
            'view todos',
            'create todos',
            'edit todos',
            'delete todos',
            'manage todos',
            
            // Category permissions
            'view categories',
            'create categories',
            'edit categories',
            'delete categories',
            'manage categories',
            
            // User management permissions
            'view users',
            'create users',
            'edit users',
            'delete users',
            'manage users',
            
            // System permissions
            'view dashboard',
            'manage system',
            'view analytics',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // Create roles and assign permissions
        
        // Admin role - has all permissions
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $adminRole->givePermissionTo(Permission::all());

        // Manager role - can manage todos and categories but not users
        $managerRole = Role::firstOrCreate(['name' => 'manager']);
        $managerRole->givePermissionTo([
            'view todos',
            'create todos',
            'edit todos',
            'delete todos',
            'manage todos',
            'view categories',
            'create categories',
            'edit categories',
            'delete categories',
            'manage categories',
            'view dashboard',
            'view analytics',
        ]);

        // User role - basic todo management
        $userRole = Role::firstOrCreate(['name' => 'user']);
        $userRole->givePermissionTo([
            'view todos',
            'create todos',
            'edit todos',
            'delete todos',
            'view categories',
            'create categories',
            'edit categories',
            'delete categories',
            'view dashboard',
        ]);

        // Guest role - read-only access
        $guestRole = Role::firstOrCreate(['name' => 'guest']);
        $guestRole->givePermissionTo([
            'view todos',
            'view categories',
            'view dashboard',
        ]);

        // Create default admin user if it doesn't exist
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@todoapp.com'],
            [
                'name' => 'Admin User',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );
        $adminUser->assignRole('admin');

        // Create default manager user if it doesn't exist
        $managerUser = User::firstOrCreate(
            ['email' => 'manager@todoapp.com'],
            [
                'name' => 'Manager User',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );
        $managerUser->assignRole('manager');

        // Create default regular user if it doesn't exist
        $regularUser = User::firstOrCreate(
            ['email' => 'user@todoapp.com'],
            [
                'name' => 'Regular User',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );
        $regularUser->assignRole('user');

        $this->command->info('Roles and permissions have been seeded successfully!');
        $this->command->info('Default users created:');
        $this->command->info('Admin: admin@todoapp.com / password');
        $this->command->info('Manager: manager@todoapp.com / password');
        $this->command->info('User: user@todoapp.com / password');
    }
}
