<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router } from '@inertiajs/vue3';
import { ref, computed } from 'vue';
import {
    ArrowLeftIcon,
    PencilIcon,
    TrashIcon,
    PlusIcon,
    MagnifyingGlassIcon,
    FunnelIcon,
    CheckIcon,
    ClockIcon,
    CalendarIcon,
    ExclamationTriangleIcon,
    TagIcon,
    ChartBarIcon,
    FolderIcon,
} from '@heroicons/vue/24/outline';
import { CheckCircleIcon } from '@heroicons/vue/24/solid';

const props = defineProps({
    category: Object,
    todos: Object,
    stats: Object,
});

const showFilters = ref(false);
const searchQuery = ref('');
const statusFilter = ref('');
const priorityFilter = ref('');

// Computed filtered todos
const filteredTodos = computed(() => {
    if (!props.todos?.data) return [];
    
    let filtered = props.todos.data;
    
    // Search filter
    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase();
        filtered = filtered.filter(todo => 
            todo.title.toLowerCase().includes(query) ||
            (todo.description && todo.description.toLowerCase().includes(query))
        );
    }
    
    // Status filter
    if (statusFilter.value) {
        if (statusFilter.value === 'completed') {
            filtered = filtered.filter(todo => todo.is_completed);
        } else if (statusFilter.value === 'pending') {
            filtered = filtered.filter(todo => !todo.is_completed);
        } else if (statusFilter.value === 'overdue') {
            filtered = filtered.filter(todo => !todo.is_completed && todo.due_date && new Date(todo.due_date) < new Date());
        }
    }
    
    // Priority filter
    if (priorityFilter.value) {
        filtered = filtered.filter(todo => todo.priority === priorityFilter.value);
    }
    
    return filtered;
});

// Delete category
const deleteCategory = () => {
    if (confirm(`Are you sure you want to delete the category "${props.category.name}"? Associated todos will be moved to uncategorized.`)) {
        router.delete(route('categories.destroy', props.category.id), {
            onSuccess: () => {
                router.visit(route('categories.index'));
            },
        });
    }
};

// Toggle todo completion
const toggleTodo = (todo) => {
    router.post(route('todos.toggle', todo.id), {}, {
        preserveScroll: true,
    });
};

// Delete todo
const deleteTodo = (todo) => {
    if (confirm('Are you sure you want to delete this todo?')) {
        router.delete(route('todos.destroy', todo.id), {
            preserveScroll: true,
        });
    }
};

// Get priority color
const getPriorityColor = (priority) => {
    const colors = {
        high: 'text-red-600 bg-red-100',
        medium: 'text-yellow-600 bg-yellow-100',
        low: 'text-green-600 bg-green-100',
    };
    return colors[priority] || 'text-gray-600 bg-gray-100';
};

// Check if todo is overdue
const isOverdue = (todo) => {
    return todo.due_date && new Date(todo.due_date) < new Date() && !todo.is_completed;
};

// Check if todo is due today
const isDueToday = (todo) => {
    if (!todo.due_date) return false;
    const today = new Date().toDateString();
    return new Date(todo.due_date).toDateString() === today;
};

// Format date
const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
};

// Clear filters
const clearFilters = () => {
    searchQuery.value = '';
    statusFilter.value = '';
    priorityFilter.value = '';
};

const priorities = {
    high: 'High Priority',
    medium: 'Medium Priority',
    low: 'Low Priority',
};
</script>

<template>
    <Head :title="`Category: ${category.name}`" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <Link
                        :href="route('categories.index')"
                        class="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <ArrowLeftIcon class="w-5 h-5" />
                    </Link>
                    <div class="flex items-center space-x-3">
                        <div
                            :style="{ backgroundColor: category.color }"
                            class="w-6 h-6 rounded-full"
                        />
                        <div>
                            <h2 class="text-xl font-semibold leading-tight text-gray-800">
                                {{ category.name }}
                            </h2>
                            <p v-if="category.description" class="text-sm text-gray-600 mt-1">
                                {{ category.description }}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div class="flex items-center space-x-3">
                    <Link
                        :href="route('todos.create', { category_id: category.id })"
                        class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                        <PlusIcon class="w-4 h-4 mr-2" />
                        Add Todo
                    </Link>
                    
                    <Link
                        :href="route('categories.edit', category.id)"
                        class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                        <PencilIcon class="w-4 h-4 mr-2" />
                        Edit
                    </Link>
                    
                    <button
                        @click="deleteCategory"
                        class="inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        <TrashIcon class="w-4 h-4 mr-2" />
                        Delete
                    </button>
                </div>
            </div>
        </template>

        <div class="py-12">
            <div class="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                <!-- Category Statistics -->
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-lg font-medium text-gray-900">Category Overview</h3>
                        <ChartBarIcon class="w-5 h-5 text-gray-400" />
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div class="text-center">
                            <div class="text-2xl font-bold text-gray-900">{{ stats.total_todos }}</div>
                            <div class="text-sm text-gray-600">Total Todos</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-green-600">{{ stats.completed_todos }}</div>
                            <div class="text-sm text-gray-600">Completed</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-blue-600">{{ stats.pending_todos }}</div>
                            <div class="text-sm text-gray-600">Pending</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-red-600">{{ stats.overdue_todos }}</div>
                            <div class="text-sm text-gray-600">Overdue</div>
                        </div>
                    </div>
                    
                    <!-- Progress Bar -->
                    <div v-if="stats.total_todos > 0" class="mt-6">
                        <div class="flex justify-between items-center mb-2">
                            <span class="text-sm text-gray-600">Completion Progress</span>
                            <span class="text-sm font-medium text-gray-900">
                                {{ Math.round((stats.completed_todos / stats.total_todos) * 100) }}%
                            </span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-3">
                            <div
                                :style="{ 
                                    width: `${(stats.completed_todos / stats.total_todos) * 100}%`,
                                    backgroundColor: category.color 
                                }"
                                class="h-3 rounded-full transition-all duration-300"
                            />
                        </div>
                    </div>
                </div>

                <!-- Filters and Search -->
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <div class="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                        <!-- Search -->
                        <div class="flex-1 max-w-lg">
                            <div class="relative">
                                <MagnifyingGlassIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    v-model="searchQuery"
                                    type="text"
                                    placeholder="Search todos in this category..."
                                    class="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                />
                            </div>
                        </div>

                        <!-- Filter Toggle -->
                        <button
                            @click="showFilters = !showFilters"
                            class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        >
                            <FunnelIcon class="w-4 h-4 mr-2" />
                            Filters
                        </button>
                    </div>

                    <!-- Advanced Filters -->
                    <div v-show="showFilters" class="mt-4 pt-4 border-t border-gray-200">
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    v-model="statusFilter"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                >
                                    <option value="">All</option>
                                    <option value="pending">Pending</option>
                                    <option value="completed">Completed</option>
                                    <option value="overdue">Overdue</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                                <select
                                    v-model="priorityFilter"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                >
                                    <option value="">All Priorities</option>
                                    <option v-for="(label, value) in priorities" :key="value" :value="value">
                                        {{ label }}
                                    </option>
                                </select>
                            </div>

                            <div class="flex items-end">
                                <button
                                    @click="clearFilters"
                                    class="text-sm text-gray-600 hover:text-gray-900"
                                >
                                    Clear filters
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Todos List -->
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div v-if="filteredTodos.length > 0">
                        <div class="px-6 py-3 border-b border-gray-200 bg-gray-50">
                            <h3 class="text-sm font-medium text-gray-900">
                                Todos in {{ category.name }} ({{ filteredTodos.length }})
                            </h3>
                        </div>

                        <div class="divide-y divide-gray-200">
                            <div v-for="todo in filteredTodos" :key="todo.id" class="px-6 py-4 hover:bg-gray-50">
                                <div class="flex items-start space-x-4">
                                    <!-- Complete Button -->
                                    <button
                                        @click="toggleTodo(todo)"
                                        class="mt-1 flex-shrink-0"
                                    >
                                        <CheckCircleIcon
                                            v-if="todo.is_completed"
                                            class="w-5 h-5 text-green-600"
                                        />
                                        <div
                                            v-else
                                            class="w-5 h-5 border-2 border-gray-300 rounded-full hover:border-primary-500 transition-colors"
                                        />
                                    </button>

                                    <!-- Todo Content -->
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-start justify-between">
                                            <div class="flex-1">
                                                <h3 :class="['text-sm font-medium', todo.is_completed ? 'line-through text-gray-500' : 'text-gray-900']">
                                                    {{ todo.title }}
                                                </h3>
                                                <p v-if="todo.description" :class="['text-sm mt-1', todo.is_completed ? 'line-through text-gray-400' : 'text-gray-600']">
                                                    {{ todo.description }}
                                                </p>

                                                <!-- Meta Information -->
                                                <div class="flex items-center space-x-4 mt-2">
                                                    <!-- Priority -->
                                                    <span :class="['inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', getPriorityColor(todo.priority)]">
                                                        {{ priorities[todo.priority] }}
                                                    </span>

                                                    <!-- Due Date -->
                                                    <span v-if="todo.due_date" :class="['inline-flex items-center text-xs', isOverdue(todo) ? 'text-red-600' : isDueToday(todo) ? 'text-yellow-600' : 'text-gray-500']">
                                                        <CalendarIcon class="w-3 h-3 mr-1" />
                                                        {{ formatDate(todo.due_date) }}
                                                        <ExclamationTriangleIcon v-if="isOverdue(todo)" class="w-3 h-3 ml-1" />
                                                    </span>

                                                    <!-- Tags -->
                                                    <div v-if="todo.tags && todo.tags.length > 0" class="flex items-center space-x-1">
                                                        <TagIcon class="w-3 h-3 text-gray-400" />
                                                        <div class="flex space-x-1">
                                                            <span
                                                                v-for="tag in todo.tags.slice(0, 3)"
                                                                :key="tag"
                                                                class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                                                            >
                                                                {{ tag }}
                                                            </span>
                                                            <span v-if="todo.tags.length > 3" class="text-xs text-gray-500">
                                                                +{{ todo.tags.length - 3 }} more
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <!-- Actions -->
                                            <div class="flex items-center space-x-2 ml-4">
                                                <Link
                                                    :href="route('todos.edit', todo.id)"
                                                    class="text-gray-400 hover:text-primary-600"
                                                >
                                                    <PencilIcon class="w-4 h-4" />
                                                </Link>
                                                <button
                                                    @click="deleteTodo(todo)"
                                                    class="text-gray-400 hover:text-red-600"
                                                >
                                                    <TrashIcon class="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Empty State -->
                    <div v-else class="px-6 py-12 text-center">
                        <FolderIcon class="w-12 h-12 mx-auto text-gray-300 mb-4" />
                        <h3 class="text-lg font-medium text-gray-900 mb-2">
                            {{ searchQuery || statusFilter || priorityFilter ? 'No matching todos found' : 'No todos in this category' }}
                        </h3>
                        <p class="text-gray-500 mb-6">
                            {{ searchQuery || statusFilter || priorityFilter 
                                ? 'Try adjusting your filters to see more results.' 
                                : 'Get started by creating your first todo in this category.' 
                            }}
                        </p>
                        <div class="flex justify-center space-x-3">
                            <button
                                v-if="searchQuery || statusFilter || priorityFilter"
                                @click="clearFilters"
                                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                                Clear Filters
                            </button>
                            <Link
                                :href="route('todos.create', { category_id: category.id })"
                                class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
                            >
                                <PlusIcon class="w-4 h-4 mr-2" />
                                Create Todo
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>