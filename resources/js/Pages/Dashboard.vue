<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link } from '@inertiajs/vue3';
import { 
    CheckCircleIcon, 
    ClockIcon, 
    ExclamationTriangleIcon,
    PlusIcon,
    CalendarIcon,
    FireIcon,
    FolderIcon,
    TrendingUpIcon,
    ArchiveBoxIcon
} from '@heroicons/vue/24/outline';
import { computed } from 'vue';

const props = defineProps({
    stats: Object,
    recentTodos: Array,
    upcomingTodos: Array,
    overdueTodos: Array,
    priorityDistribution: Object,
    categoryStats: Array,
    activityData: Array,
    insights: Array,
});

const getInsightIcon = (iconName) => {
    const icons = {
        CheckCircleIcon,
        ClockIcon,
        ExclamationTriangleIcon,
        CalendarIcon,
        FireIcon,
        FolderIcon,
        TrendingUpIcon,
        ArchiveBoxIcon
    };
    return icons[iconName] || ExclamationTriangleIcon;
};

const getInsightColor = (type) => {
    const colors = {
        success: 'text-green-600 bg-green-100',
        warning: 'text-yellow-600 bg-yellow-100',
        danger: 'text-red-600 bg-red-100',
        info: 'text-blue-600 bg-blue-100',
    };
    return colors[type] || 'text-gray-600 bg-gray-100';
};

const getPriorityColor = (priority) => {
    const colors = {
        high: 'text-red-600 bg-red-100',
        medium: 'text-yellow-600 bg-yellow-100',
        low: 'text-green-600 bg-green-100',
    };
    return colors[priority] || 'text-gray-600 bg-gray-100';
};

const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
};
</script>

<template>
    <Head title="Dashboard" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex justify-between items-center">
                <h2 class="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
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
                <!-- Statistics Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-500">Total Todos</p>
                                <p class="text-3xl font-bold text-gray-900">{{ stats.total_todos }}</p>
                            </div>
                            <ArchiveBoxIcon class="w-12 h-12 text-primary-600" />
                        </div>
                    </div>

                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-500">Completed</p>
                                <p class="text-3xl font-bold text-green-600">{{ stats.completed_todos }}</p>
                                <p class="text-sm text-gray-500">{{ stats.completion_rate }}% rate</p>
                            </div>
                            <CheckCircleIcon class="w-12 h-12 text-green-600" />
                        </div>
                    </div>

                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-500">Pending</p>
                                <p class="text-3xl font-bold text-blue-600">{{ stats.pending_todos }}</p>
                            </div>
                            <ClockIcon class="w-12 h-12 text-blue-600" />
                        </div>
                    </div>

                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-500">Overdue</p>
                                <p class="text-3xl font-bold text-red-600">{{ stats.overdue_todos }}</p>
                            </div>
                            <ExclamationTriangleIcon class="w-12 h-12 text-red-600" />
                        </div>
                    </div>
                </div>

                <!-- Insights -->
                <div v-if="insights.length > 0" class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <h3 class="text-lg font-medium text-gray-900 mb-4">Insights</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div v-for="insight in insights" :key="insight.title" class="flex items-start space-x-3 p-4 rounded-lg border border-gray-200">
                            <div :class="['p-2 rounded-full', getInsightColor(insight.type)]">
                                <component :is="getInsightIcon(insight.icon)" class="w-5 h-5" />
                            </div>
                            <div>
                                <h4 class="font-medium text-gray-900">{{ insight.title }}</h4>
                                <p class="text-sm text-gray-600">{{ insight.message }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Recent Todos -->
                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div class="p-6 border-b border-gray-200">
                            <div class="flex justify-between items-center">
                                <h3 class="text-lg font-medium text-gray-900">Recent Todos</h3>
                                <Link :href="route('todos.index')" class="text-sm text-primary-600 hover:text-primary-900">View all</Link>
                            </div>
                        </div>
                        <div class="divide-y divide-gray-200">
                            <div v-for="todo in recentTodos" :key="todo.id" class="p-6">
                                <div class="flex items-center justify-between">
                                    <div class="flex-1">
                                        <h4 class="text-sm font-medium text-gray-900">{{ todo.title }}</h4>
                                        <p class="text-sm text-gray-500">{{ todo.description }}</p>
                                        <div class="mt-1 flex items-center space-x-2">
                                            <span :class="['inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', getPriorityColor(todo.priority)]">
                                                {{ todo.priority }}
                                            </span>
                                            <span v-if="todo.category" class="text-xs text-gray-500">
                                                {{ todo.category.name }}
                                            </span>
                                        </div>
                                    </div>
                                    <div class="ml-4">
                                        <CheckCircleIcon v-if="todo.is_completed" class="w-5 h-5 text-green-600" />
                                        <ClockIcon v-else class="w-5 h-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>
                            <div v-if="recentTodos.length === 0" class="p-6 text-center text-gray-500">
                                No todos yet. <Link :href="route('todos.create')" class="text-primary-600 hover:text-primary-900">Create your first todo</Link>
                            </div>
                        </div>
                    </div>

                    <!-- Upcoming Todos -->
                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div class="p-6 border-b border-gray-200">
                            <h3 class="text-lg font-medium text-gray-900">Upcoming Todos</h3>
                        </div>
                        <div class="divide-y divide-gray-200">
                            <div v-for="todo in upcomingTodos" :key="todo.id" class="p-6">
                                <div class="flex items-center justify-between">
                                    <div class="flex-1">
                                        <h4 class="text-sm font-medium text-gray-900">{{ todo.title }}</h4>
                                        <p class="text-sm text-gray-500">Due: {{ formatDate(todo.due_date) }}</p>
                                        <div class="mt-1">
                                            <span :class="['inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', getPriorityColor(todo.priority)]">
                                                {{ todo.priority }}
                                            </span>
                                        </div>
                                    </div>
                                    <CalendarIcon class="w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div v-if="upcomingTodos.length === 0" class="p-6 text-center text-gray-500">
                                No upcoming todos
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Priority Distribution and Categories -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Priority Distribution -->
                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 class="text-lg font-medium text-gray-900 mb-4">Priority Distribution</h3>
                        <div class="space-y-3">
                            <div v-for="(count, priority) in priorityDistribution" :key="priority" class="flex items-center justify-between">
                                <div class="flex items-center space-x-2">
                                    <span :class="['w-3 h-3 rounded-full', getPriorityColor(priority).split(' ')[1]]" />
                                    <span class="text-sm font-medium text-gray-900 capitalize">{{ priority }}</span>
                                </div>
                                <span class="text-sm text-gray-500">{{ count }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Top Categories -->
                    <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 class="text-lg font-medium text-gray-900 mb-4">Categories</h3>
                        <div class="space-y-3">
                            <div v-for="category in categoryStats" :key="category.id" class="flex items-center justify-between">
                                <div class="flex items-center space-x-2">
                                    <span :style="{ backgroundColor: category.color }" class="w-3 h-3 rounded-full" />
                                    <span class="text-sm font-medium text-gray-900">{{ category.name }}</span>
                                </div>
                                <div class="text-right">
                                    <div class="text-sm text-gray-900">{{ category.pending }}/{{ category.total }}</div>
                                    <div class="text-xs text-gray-500">{{ category.completion_rate }}% done</div>
                                </div>
                            </div>
                            <div v-if="categoryStats.length === 0" class="text-center text-gray-500">
                                <FolderIcon class="w-12 h-12 mx-auto text-gray-300 mb-2" />
                                <p class="text-sm">No categories yet</p>
                                <Link :href="route('categories.create')" class="text-primary-600 hover:text-primary-900 text-sm">Create a category</Link>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Activity Chart Placeholder -->
                <div v-if="activityData.length > 0" class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <h3 class="text-lg font-medium text-gray-900 mb-4">Activity (Last 7 Days)</h3>
                    <div class="grid grid-cols-7 gap-2">
                        <div v-for="day in activityData" :key="day.date" class="text-center">
                            <div class="text-xs text-gray-500 mb-1">{{ day.day }}</div>
                            <div class="bg-gray-100 rounded px-2 py-1">
                                <div class="text-xs text-green-600">+{{ day.completed }}</div>
                                <div class="text-xs text-blue-600">{{ day.created }}</div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-2 flex justify-center space-x-4 text-xs text-gray-500">
                        <div class="flex items-center">
                            <div class="w-2 h-2 bg-green-600 rounded mr-1"></div>
                            Completed
                        </div>
                        <div class="flex items-center">
                            <div class="w-2 h-2 bg-blue-600 rounded mr-1"></div>
                            Created
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>
