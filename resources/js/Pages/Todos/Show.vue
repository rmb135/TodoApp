<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router } from '@inertiajs/vue3';
import {
    PencilIcon,
    TrashIcon,
    CheckCircleIcon,
    ClockIcon,
    CalendarIcon,
    TagIcon,
    FolderIcon,
    ExclamationTriangleIcon,
} from '@heroicons/vue/24/outline';

const props = defineProps({
    todo: Object,
});

// Toggle todo completion
const toggleTodo = () => {
    router.post(route('todos.toggle', props.todo.id), {}, {
        preserveScroll: true,
    });
};

// Delete todo
const deleteTodo = () => {
    if (confirm('Are you sure you want to delete this todo?')) {
        router.delete(route('todos.destroy', props.todo.id));
    }
};

// Get priority color
const getPriorityColor = (priority) => {
    const colors = {
        high: 'text-red-600 bg-red-100 border-red-200',
        medium: 'text-yellow-600 bg-yellow-100 border-yellow-200',
        low: 'text-green-600 bg-green-100 border-green-200',
    };
    return colors[priority] || 'text-gray-600 bg-gray-100 border-gray-200';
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
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
};

// Format relative date
const formatRelativeDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays > 1) return `In ${diffDays} days`;
    if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
    
    return formatDate(dateString);
};

// Time since creation
const timeSinceCreation = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = now - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    
    if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffMinutes > 0) return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
    return 'Just now';
};
</script>

<template>
    <Head :title="todo.title" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-xl font-semibold leading-tight text-gray-800">
                        Todo Details
                    </h2>
                    <p class="text-sm text-gray-600 mt-1">
                        Created {{ timeSinceCreation(todo.created_at) }}
                    </p>
                </div>
                <div class="flex items-center space-x-3">
                    <Link 
                        :href="route('todos.edit', todo.id)"
                        class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                        <PencilIcon class="w-4 h-4 mr-2" />
                        Edit
                    </Link>
                    <button
                        @click="deleteTodo"
                        class="inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        <TrashIcon class="w-4 h-4 mr-2" />
                        Delete
                    </button>
                    <Link 
                        :href="route('todos.index')" 
                        class="text-gray-600 hover:text-gray-900"
                    >
                        ← Back to Todos
                    </Link>
                </div>
            </div>
        </template>

        <div class="py-12">
            <div class="max-w-4xl mx-auto sm:px-6 lg:px-8">
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <!-- Status Banner -->
                    <div :class="['px-6 py-4 border-b border-gray-200', todo.is_completed ? 'bg-green-50' : isOverdue(todo) ? 'bg-red-50' : isDueToday(todo) ? 'bg-yellow-50' : 'bg-blue-50']">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <CheckCircleIcon v-if="todo.is_completed" class="w-8 h-8 text-green-600" />
                                <ExclamationTriangleIcon v-else-if="isOverdue(todo)" class="w-8 h-8 text-red-600" />
                                <CalendarIcon v-else-if="isDueToday(todo)" class="w-8 h-8 text-yellow-600" />
                                <ClockIcon v-else class="w-8 h-8 text-blue-600" />
                                
                                <div>
                                    <p :class="['text-lg font-semibold', todo.is_completed ? 'text-green-800' : isOverdue(todo) ? 'text-red-800' : isDueToday(todo) ? 'text-yellow-800' : 'text-blue-800']">
                                        {{ todo.is_completed ? 'Completed' : isOverdue(todo) ? 'Overdue' : isDueToday(todo) ? 'Due Today' : 'Pending' }}
                                    </p>
                                    <p :class="['text-sm', todo.is_completed ? 'text-green-600' : isOverdue(todo) ? 'text-red-600' : isDueToday(todo) ? 'text-yellow-600' : 'text-blue-600']">
                                        <span v-if="todo.is_completed">
                                            Completed on {{ formatDate(todo.completed_at) }}
                                        </span>
                                        <span v-else-if="todo.due_date">
                                            Due {{ formatRelativeDate(todo.due_date) }}
                                        </span>
                                        <span v-else>
                                            No due date set
                                        </span>
                                    </p>
                                </div>
                            </div>
                            
                            <button
                                @click="toggleTodo"
                                :class="[
                                    'inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md',
                                    todo.is_completed 
                                        ? 'text-blue-700 bg-blue-100 hover:bg-blue-200' 
                                        : 'text-green-700 bg-green-100 hover:bg-green-200'
                                ]"
                            >
                                <CheckCircleIcon v-if="!todo.is_completed" class="w-4 h-4 mr-2" />
                                <ClockIcon v-else class="w-4 h-4 mr-2" />
                                {{ todo.is_completed ? 'Mark as Pending' : 'Mark as Complete' }}
                            </button>
                        </div>
                    </div>

                    <!-- Todo Content -->
                    <div class="p-6">
                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <!-- Main Content -->
                            <div class="lg:col-span-2 space-y-6">
                                <!-- Title and Description -->
                                <div>
                                    <h1 :class="['text-2xl font-bold mb-3', todo.is_completed ? 'line-through text-gray-500' : 'text-gray-900']">
                                        {{ todo.title }}
                                    </h1>
                                    <div v-if="todo.description" :class="['prose max-w-none', todo.is_completed ? 'line-through text-gray-400' : 'text-gray-700']">
                                        <p class="whitespace-pre-wrap">{{ todo.description }}</p>
                                    </div>
                                    <p v-else class="text-gray-500 italic">
                                        No description provided.
                                    </p>
                                </div>

                                <!-- Tags -->
                                <div v-if="todo.tags && todo.tags.length > 0">
                                    <h3 class="text-sm font-medium text-gray-900 mb-2 flex items-center">
                                        <TagIcon class="w-4 h-4 mr-2" />
                                        Tags
                                    </h3>
                                    <div class="flex flex-wrap gap-2">
                                        <span
                                            v-for="tag in todo.tags"
                                            :key="tag"
                                            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                                        >
                                            {{ tag }}
                                        </span>
                                    </div>
                                </div>

                                <!-- Activity Timeline -->
                                <div>
                                    <h3 class="text-sm font-medium text-gray-900 mb-3">Activity</h3>
                                    <div class="flow-root">
                                        <ul class="-mb-8">
                                            <li v-if="todo.completed_at">
                                                <div class="relative pb-8">
                                                    <div class="relative flex space-x-3">
                                                        <div>
                                                            <span class="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center ring-8 ring-white">
                                                                <CheckCircleIcon class="h-5 w-5 text-white" />
                                                            </span>
                                                        </div>
                                                        <div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                                            <div>
                                                                <p class="text-sm text-gray-500">
                                                                    Todo marked as completed
                                                                </p>
                                                            </div>
                                                            <div class="whitespace-nowrap text-right text-sm text-gray-500">
                                                                {{ formatDate(todo.completed_at) }}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                            
                                            <li v-if="todo.updated_at !== todo.created_at">
                                                <div class="relative pb-8">
                                                    <div class="relative flex space-x-3">
                                                        <div>
                                                            <span class="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white">
                                                                <PencilIcon class="h-5 w-5 text-white" />
                                                            </span>
                                                        </div>
                                                        <div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                                            <div>
                                                                <p class="text-sm text-gray-500">
                                                                    Todo updated
                                                                </p>
                                                            </div>
                                                            <div class="whitespace-nowrap text-right text-sm text-gray-500">
                                                                {{ formatDate(todo.updated_at) }}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                            
                                            <li>
                                                <div class="relative">
                                                    <div class="relative flex space-x-3">
                                                        <div>
                                                            <span class="h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center ring-8 ring-white">
                                                                <ClockIcon class="h-5 w-5 text-white" />
                                                            </span>
                                                        </div>
                                                        <div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                                            <div>
                                                                <p class="text-sm text-gray-500">
                                                                    Todo created
                                                                </p>
                                                            </div>
                                                            <div class="whitespace-nowrap text-right text-sm text-gray-500">
                                                                {{ formatDate(todo.created_at) }}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <!-- Sidebar -->
                            <div class="space-y-6">
                                <!-- Quick Details -->
                                <div class="bg-gray-50 rounded-lg p-4">
                                    <h3 class="text-sm font-medium text-gray-900 mb-3">Details</h3>
                                    <dl class="space-y-3">
                                        <!-- Priority -->
                                        <div>
                                            <dt class="text-xs font-medium text-gray-500 uppercase tracking-wide">Priority</dt>
                                            <dd class="mt-1">
                                                <span :class="['inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', getPriorityColor(todo.priority)]">
                                                    {{ todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1) }}
                                                </span>
                                            </dd>
                                        </div>

                                        <!-- Category -->
                                        <div>
                                            <dt class="text-xs font-medium text-gray-500 uppercase tracking-wide">Category</dt>
                                            <dd class="mt-1">
                                                <div v-if="todo.category" class="flex items-center space-x-2">
                                                    <span
                                                        :style="{ backgroundColor: todo.category.color }"
                                                        class="w-3 h-3 rounded-full"
                                                    />
                                                    <span class="text-sm text-gray-900">{{ todo.category.name }}</span>
                                                </div>
                                                <span v-else class="text-sm text-gray-500">No category</span>
                                            </dd>
                                        </div>

                                        <!-- Due Date -->
                                        <div>
                                            <dt class="text-xs font-medium text-gray-500 uppercase tracking-wide">Due Date</dt>
                                            <dd class="mt-1">
                                                <div v-if="todo.due_date" class="flex items-center space-x-2">
                                                    <CalendarIcon class="w-4 h-4 text-gray-400" />
                                                    <div>
                                                        <div class="text-sm text-gray-900">{{ formatDate(todo.due_date) }}</div>
                                                        <div :class="['text-xs', isOverdue(todo) ? 'text-red-600' : isDueToday(todo) ? 'text-yellow-600' : 'text-gray-500']">
                                                            {{ formatRelativeDate(todo.due_date) }}
                                                        </div>
                                                    </div>
                                                </div>
                                                <span v-else class="text-sm text-gray-500">No due date</span>
                                            </dd>
                                        </div>

                                        <!-- Status -->
                                        <div>
                                            <dt class="text-xs font-medium text-gray-500 uppercase tracking-wide">Status</dt>
                                            <dd class="mt-1">
                                                <span :class="[
                                                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                                                    todo.is_completed ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                                ]">
                                                    {{ todo.is_completed ? 'Completed' : 'Pending' }}
                                                </span>
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                <!-- Actions -->
                                <div class="bg-gray-50 rounded-lg p-4">
                                    <h3 class="text-sm font-medium text-gray-900 mb-3">Actions</h3>
                                    <div class="space-y-2">
                                        <Link
                                            :href="route('todos.edit', todo.id)"
                                            class="block w-full text-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                                        >
                                            <PencilIcon class="w-4 h-4 inline mr-2" />
                                            Edit Todo
                                        </Link>
                                        
                                        <button
                                            @click="toggleTodo"
                                            :class="[
                                                'block w-full text-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2',
                                                todo.is_completed 
                                                    ? 'text-blue-700 bg-blue-100 hover:bg-blue-200 focus:ring-blue-500' 
                                                    : 'text-green-700 bg-green-100 hover:bg-green-200 focus:ring-green-500'
                                            ]"
                                        >
                                            <CheckCircleIcon v-if="!todo.is_completed" class="w-4 h-4 inline mr-2" />
                                            <ClockIcon v-else class="w-4 h-4 inline mr-2" />
                                            {{ todo.is_completed ? 'Mark as Pending' : 'Mark as Complete' }}
                                        </button>
                                        
                                        <button
                                            @click="deleteTodo"
                                            class="block w-full text-center px-3 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                        >
                                            <TrashIcon class="w-4 h-4 inline mr-2" />
                                            Delete Todo
                                        </button>
                                    </div>
                                </div>

                                <!-- Category Link -->
                                <div v-if="todo.category" class="bg-gray-50 rounded-lg p-4">
                                    <h3 class="text-sm font-medium text-gray-900 mb-2">Category</h3>
                                    <Link
                                        :href="route('categories.show', todo.category.id)"
                                        class="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50"
                                    >
                                        <span
                                            :style="{ backgroundColor: todo.category.color }"
                                            class="w-4 h-4 rounded-full"
                                        />
                                        <div class="flex-1">
                                            <p class="text-sm font-medium text-gray-900">{{ todo.category.name }}</p>
                                            <p v-if="todo.category.description" class="text-xs text-gray-500">{{ todo.category.description }}</p>
                                        </div>
                                        <FolderIcon class="w-4 h-4 text-gray-400" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>