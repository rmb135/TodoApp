<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router, useForm } from '@inertiajs/vue3';
import { ref, computed, watch } from 'vue';
import {
    MagnifyingGlassIcon,
    PlusIcon,
    FunnelIcon,
    CheckIcon,
    PencilIcon,
    TrashIcon,
    XMarkIcon,
    ClockIcon,
    ExclamationTriangleIcon,
    CalendarIcon,
    TagIcon,
    AdjustmentsHorizontalIcon,
} from '@heroicons/vue/24/outline';
import { CheckCircleIcon } from '@heroicons/vue/24/solid';

const props = defineProps({
    todos: Object,
    categories: Array,
    stats: Object,
    filters: Object,
    priorities: Object,
});

// Filter form
const filterForm = useForm({
    search: props.filters.search || '',
    status: props.filters.status || '',
    priority: props.filters.priority || '',
    category_id: props.filters.category_id || '',
    sort_by: props.filters.sort_by || 'created_at',
    sort_order: props.filters.sort_order || 'desc',
});

// Selected todos for bulk operations
const selectedTodos = ref([]);
const showFilters = ref(false);

// Toggle todo completion
const toggleTodo = (todo) => {
    router.post(route('todos.toggle', todo.id), {}, {
        preserveScroll: true,
        onSuccess: () => {
            selectedTodos.value = selectedTodos.value.filter(id => id !== todo.id);
        },
    });
};

// Delete todo
const deleteTodo = (todo) => {
    if (confirm('Are you sure you want to delete this todo?')) {
        router.delete(route('todos.destroy', todo.id), {
            preserveScroll: true,
            onSuccess: () => {
                selectedTodos.value = selectedTodos.value.filter(id => id !== todo.id);
            },
        });
    }
};

// Bulk operations
const bulkDelete = () => {
    if (selectedTodos.value.length === 0) return;
    if (confirm(`Are you sure you want to delete ${selectedTodos.value.length} selected todos?`)) {
        router.post(route('todos.bulk'), {
            action: 'delete',
            todo_ids: selectedTodos.value,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                selectedTodos.value = [];
            },
        });
    }
};

const bulkComplete = () => {
    if (selectedTodos.value.length === 0) return;
    router.post(route('todos.bulk'), {
        action: 'complete',
        todo_ids: selectedTodos.value,
    }, {
        preserveScroll: true,
        onSuccess: () => {
            selectedTodos.value = [];
        },
    });
};

const bulkIncomplete = () => {
    if (selectedTodos.value.length === 0) return;
    router.post(route('todos.bulk'), {
        action: 'incomplete',
        todo_ids: selectedTodos.value,
    }, {
        preserveScroll: true,
        onSuccess: () => {
            selectedTodos.value = [];
        },
    });
};

// Toggle all todos selection
const toggleSelectAll = () => {
    if (selectedTodos.value.length === props.todos.data.length) {
        selectedTodos.value = [];
    } else {
        selectedTodos.value = props.todos.data.map(todo => todo.id);
    }
};

// Apply filters
const applyFilters = () => {
    filterForm.get(route('todos.index'), {
        preserveState: true,
        preserveScroll: true,
    });
};

// Watch for filter changes
watch(() => filterForm.search, (value) => {
    if (value === '') {
        applyFilters();
    }
});

// Clear filters
const clearFilters = () => {
    filterForm.reset();
    applyFilters();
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

// Get status color
const getStatusColor = (todo) => {
    if (todo.is_completed) return 'text-green-600 bg-green-100';
    if (isOverdue(todo)) return 'text-red-600 bg-red-100';
    return 'text-blue-600 bg-blue-100';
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

// Computed properties
const allSelected = computed(() => {
    return props.todos.data.length > 0 && selectedTodos.value.length === props.todos.data.length;
});

const someSelected = computed(() => {
    return selectedTodos.value.length > 0 && selectedTodos.value.length < props.todos.data.length;
});
</script>

<template>
    <Head title="Todos" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex justify-between items-center">
                <div>
                    <h2 class="text-xl font-semibold leading-tight text-gray-800">
                        Todos
                    </h2>
                    <p class="text-sm text-gray-600 mt-1">
                        {{ stats.total_todos }} total, {{ stats.completed_todos }} completed, {{ stats.pending_todos }} pending
                    </p>
                </div>
                <Link 
                    :href="route('todos.create')" 
                    class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
                >
                    <PlusIcon class="w-4 h-4 mr-2" />
                    Add Todo
                </Link>
            </div>
        </template>

        <div class="py-12">
            <div class="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                <!-- Filters and Search -->
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <div class="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                        <!-- Search -->
                        <div class="flex-1 max-w-lg">
                            <div class="relative">
                                <MagnifyingGlassIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    v-model="filterForm.search"
                                    @keyup.enter="applyFilters"
                                    type="text"
                                    placeholder="Search todos..."
                                    class="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                />
                            </div>
                        </div>

                        <!-- Filter Toggle and Actions -->
                        <div class="flex items-center space-x-3">
                            <button
                                @click="showFilters = !showFilters"
                                class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                                <FunnelIcon class="w-4 h-4 mr-2" />
                                Filters
                            </button>

                            <!-- Bulk Actions -->
                            <div v-if="selectedTodos.length > 0" class="flex items-center space-x-2">
                                <span class="text-sm text-gray-600">{{ selectedTodos.length }} selected</span>
                                <button
                                    @click="bulkComplete"
                                    class="inline-flex items-center px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded hover:bg-green-200"
                                >
                                    <CheckIcon class="w-3 h-3 mr-1" />
                                    Complete
                                </button>
                                <button
                                    @click="bulkIncomplete"
                                    class="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded hover:bg-blue-200"
                                >
                                    <ClockIcon class="w-3 h-3 mr-1" />
                                    Reopen
                                </button>
                                <button
                                    @click="bulkDelete"
                                    class="inline-flex items-center px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded hover:bg-red-200"
                                >
                                    <TrashIcon class="w-3 h-3 mr-1" />
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Advanced Filters -->
                    <div v-show="showFilters" class="mt-4 pt-4 border-t border-gray-200">
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    v-model="filterForm.status"
                                    @change="applyFilters"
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
                                    v-model="filterForm.priority"
                                    @change="applyFilters"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                >
                                    <option value="">All Priorities</option>
                                    <option v-for="(label, value) in priorities" :key="value" :value="value">
                                        {{ label }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    v-model="filterForm.category_id"
                                    @change="applyFilters"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                >
                                    <option value="">All Categories</option>
                                    <option v-for="category in categories" :key="category.id" :value="category.id">
                                        {{ category.name }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                                <select
                                    v-model="filterForm.sort_by"
                                    @change="applyFilters"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                >
                                    <option value="created_at">Created Date</option>
                                    <option value="updated_at">Updated Date</option>
                                    <option value="due_date">Due Date</option>
                                    <option value="priority">Priority</option>
                                    <option value="title">Title</option>
                                </select>
                            </div>
                        </div>

                        <div class="mt-4 flex justify-end">
                            <button
                                @click="clearFilters"
                                class="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Clear all filters
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Todos List -->
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div v-if="todos.data.length > 0">
                        <!-- Header with select all -->
                        <div class="px-6 py-3 border-b border-gray-200 bg-gray-50">
                            <div class="flex items-center">
                                <input
                                    type="checkbox"
                                    :checked="allSelected"
                                    :indeterminate="someSelected"
                                    @change="toggleSelectAll"
                                    class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                />
                                <label class="ml-3 text-sm text-gray-600">
                                    {{ allSelected ? 'Deselect all' : 'Select all' }}
                                </label>
                            </div>
                        </div>

                        <!-- Todo Items -->
                        <div class="divide-y divide-gray-200">
                            <div v-for="todo in todos.data" :key="todo.id" class="px-6 py-4 hover:bg-gray-50">
                                <div class="flex items-start space-x-4">
                                    <!-- Checkbox -->
                                    <input
                                        v-model="selectedTodos"
                                        :value="todo.id"
                                        type="checkbox"
                                        class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                                    />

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

                                                    <!-- Category -->
                                                    <span v-if="todo.category" class="inline-flex items-center text-xs text-gray-500">
                                                        <span
                                                            :style="{ backgroundColor: todo.category.color }"
                                                            class="w-2 h-2 rounded-full mr-1"
                                                        />
                                                        {{ todo.category.name }}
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

                        <!-- Pagination -->
                        <div v-if="todos.links && todos.links.length > 3" class="px-6 py-3 border-t border-gray-200 bg-gray-50">
                            <div class="flex items-center justify-between">
                                <div class="text-sm text-gray-700">
                                    Showing {{ todos.from }} to {{ todos.to }} of {{ todos.total }} results
                                </div>
                                <div class="flex space-x-2">
                                    <Link
                                        v-for="link in todos.links"
                                        :key="link.label"
                                        :href="link.url"
                                        v-html="link.label"
                                        :class="[
                                            'px-3 py-2 text-sm font-medium border rounded-md',
                                            link.active
                                                ? 'bg-primary-50 border-primary-500 text-primary-600'
                                                : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50',
                                            !link.url ? 'opacity-50 cursor-not-allowed' : 'hover:text-gray-700'
                                        ]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Empty State -->
                    <div v-else class="px-6 py-12 text-center">
                        <ClockIcon class="w-12 h-12 mx-auto text-gray-300 mb-4" />
                        <h3 class="text-lg font-medium text-gray-900 mb-2">No todos found</h3>
                        <p class="text-gray-500 mb-6">Get started by creating your first todo.</p>
                        <Link
                            :href="route('todos.create')"
                            class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
                        >
                            <PlusIcon class="w-4 h-4 mr-2" />
                            Create Todo
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>