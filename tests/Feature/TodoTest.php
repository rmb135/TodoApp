<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Todo;
use App\Models\TodoCategory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use Spatie\Permission\Models\Role;

class TodoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create roles
        Role::create(['name' => 'admin']);
        Role::create(['name' => 'user']);
    }

    public function test_user_can_create_todo(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        $todoData = [
            'title' => 'Test Todo',
            'description' => 'Test Description',
            'priority' => 'medium',
            'due_date' => '2024-12-31 17:00:00',
        ];

        $response = $this->actingAs($user)
            ->post('/todos', $todoData);

        $response->assertStatus(302); // Redirect after creation
        $this->assertDatabaseHas('todos', [
            'title' => 'Test Todo',
            'user_id' => $user->id,
        ]);
    }

    public function test_user_can_view_todos(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        Todo::factory()->count(3)->forUser($user)->create();

        $response = $this->actingAs($user)->get('/todos');

        $response->assertStatus(200)
            ->assertInertia(fn ($page) => $page
                ->component('Todos/Index')
                ->has('todos.data', 3)
            );
    }

    public function test_user_can_toggle_todo_completion(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        $todo = Todo::factory()->forUser($user)->create(['is_completed' => false]);

        $response = $this->actingAs($user)
            ->post("/todos/{$todo->id}/toggle");

        $response->assertStatus(200);
        $this->assertTrue($todo->fresh()->is_completed);
        $this->assertNotNull($todo->fresh()->completed_at);
    }

    public function test_user_can_update_todo(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        $todo = Todo::factory()->forUser($user)->create();
        
        $updateData = [
            'title' => 'Updated Todo Title',
            'description' => 'Updated description',
            'priority' => 'high',
        ];

        $response = $this->actingAs($user)
            ->put("/todos/{$todo->id}", $updateData);

        $response->assertStatus(200);
        $this->assertDatabaseHas('todos', [
            'id' => $todo->id,
            'title' => 'Updated Todo Title',
        ]);
    }

    public function test_user_can_delete_todo(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        $todo = Todo::factory()->forUser($user)->create();

        $response = $this->actingAs($user)
            ->delete("/todos/{$todo->id}");

        $response->assertStatus(200);
        $this->assertSoftDeleted('todos', ['id' => $todo->id]);
    }

    public function test_user_cannot_access_other_users_todos(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $user1->assignRole('user');
        $user2->assignRole('user');
        
        $todo = Todo::factory()->forUser($user2)->create();

        $response = $this->actingAs($user1)
            ->get("/todos/{$todo->id}");

        $response->assertStatus(403); // Forbidden
    }

    public function test_user_can_filter_todos_by_status(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        Todo::factory()->forUser($user)->completed()->count(2)->create();
        Todo::factory()->forUser($user)->pending()->count(3)->create();

        $response = $this->actingAs($user)
            ->get('/todos?status=completed');

        $response->assertStatus(200)
            ->assertInertia(fn ($page) => $page
                ->component('Todos/Index')
                ->has('todos.data', 2)
            );
    }

    public function test_user_can_search_todos(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        Todo::factory()->forUser($user)->create(['title' => 'Important task']);
        Todo::factory()->forUser($user)->create(['title' => 'Regular task']);

        $response = $this->actingAs($user)
            ->get('/todos?search=important');

        $response->assertStatus(200)
            ->assertInertia(fn ($page) => $page
                ->component('Todos/Index')
                ->has('todos.data', 1)
            );
    }

    public function test_bulk_operations_work(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');
        
        $todos = Todo::factory()->count(3)->forUser($user)->pending()->create();

        $response = $this->actingAs($user)
            ->post('/todos/bulk', [
                'action' => 'complete',
                'todo_ids' => $todos->pluck('id')->toArray(),
            ]);

        $response->assertStatus(200);
        
        foreach ($todos as $todo) {
            $this->assertTrue($todo->fresh()->is_completed);
        }
    }

    public function test_todo_validation_works(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)
            ->post('/todos', [
                // Missing required title
                'description' => 'Test description',
            ]);

        $response->assertSessionHasErrors(['title']);
    }
}
