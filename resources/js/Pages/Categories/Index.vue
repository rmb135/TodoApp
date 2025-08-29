<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router } from '@inertiajs/vue3';
import { ref } from 'vue';
import {
    PlusIcon,
    PencilIcon,
    TrashIcon,
    FolderIcon,
    CheckCircleIcon,
    ClockIcon,
    Bars3Icon,
} from '@heroicons/vue/24/outline';

const props = defineProps({
    categories: Array,
});

const isDragging = ref(false);
const draggedItem = ref(null);

// Delete category
const deleteCategory = (category) => {
    if (confirm(`Are you sure you want to delete the category "${category.name}"? Associated todos will be moved to uncategorized.`)) {
        router.delete(route('categories.destroy', category.id), {
            preserveScroll: true,
        });
    }
};

// Drag and drop functionality
const handleDragStart = (event, category) => {
    isDragging.value = true;
    draggedItem.value = category;
    event.dataTransfer.effectAllowed = 'move';
};

const handleDragEnd = () => {
    isDragging.value = false;
    draggedItem.value = null;
};

const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
};

const handleDrop = (event, targetCategory) => {
    event.preventDefault();
    
    if (!draggedItem.value || draggedItem.value.id === targetCategory.id) {
        return;
    }

    // Reorder categories
    const updatedCategories = [...props.categories];
    const draggedIndex = updatedCategories.findIndex(cat => cat.id === draggedItem.value.id);
    const targetIndex = updatedCategories.findIndex(cat => cat.id === targetCategory.id);
    
    // Remove dragged item and insert at new position
    const [draggedCategory] = updatedCategories.splice(draggedIndex, 1);
    updatedCategories.splice(targetIndex, 0, draggedCategory);
    
    // Update sort orders
    const reorderedCategories = updatedCategories.map((category, index) => ({
        id: category.id,
        sort_order: index,
    }));

    // Send to server
    router.post(route('categories.reorder'), {
        categories: reorderedCategories,
    }, {
        preserveScroll: true,
    });
};

// Get completion percentage color
const getCompletionColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600 bg-green-100';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
};

// Format percentage
const formatPercentage = (percentage) => {
    return Math.round(percentage);
};
</script>

<template>
    <Head title="Categories" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex justify-between items-center">
                <div>
                    <h2 class="text-xl font-semibold leading-tight text-gray-800">
                        Categories
                    </h2>
                    <p class="text-sm text-gray-600 mt-1">
                        Organize your todos with categories
                    </p>
                </div>
                <Link 
                    :href="route('categories.create')" 
                    class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
                >
                    <PlusIcon class="w-4 h-4 mr-2" />
                    Add Category
                </Link>
            </div>
        </template>

        <div class="py-12">
            <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div v-if="categories.length > 0">
                        <!-- Instructions -->
                        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
                            <p class="text-sm text-gray-600">
                                <Bars3Icon class="w-4 h-4 inline mr-1" />
                                Drag and drop categories to reorder them
                            </p>
                        </div>

                        <!-- Categories Grid -->
                        <div class="p-6">
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div
                                    v-for="category in categories"
                                    :key="category.id"
                                    :draggable="true"
                                    @dragstart="handleDragStart($event, category)"
                                    @dragend="handleDragEnd"
                                    @dragover="handleDragOver"
                                    @drop="handleDrop($event, category)"
                                    :class="[
                                        'bg-white border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 cursor-move',
                                        isDragging && draggedItem?.id === category.id ? 'opacity-50 transform rotate-3' : '',
                                        isDragging && draggedItem?.id !== category.id ? 'border-dashed border-primary-300' : ''
                                    ]"
                                >
                                    <!-- Category Header -->
                                    <div class="flex items-center justify-between mb-4">
                                        <div class="flex items-center space-x-3">
                                            <div
                                                :style="{ backgroundColor: category.color }"
                                                class="w-4 h-4 rounded-full"
                                            />
                                            <h3 class="text-lg font-semibold text-gray-900">
                                                {{ category.name }}
                                            </h3>
                                        </div>
                                        
                                        <!-- Actions -->
                                        <div class="flex items-center space-x-2">
                                            <Link
                                                :href="route('categories.edit', category.id)"
                                                class="text-gray-400 hover:text-primary-600 transition-colors"
                                            >
                                                <PencilIcon class="w-4 h-4" />
                                            </Link>
                                            <button
                                                @click="deleteCategory(category)"
                                                class="text-gray-400 hover:text-red-600 transition-colors"
                                            >
                                                <TrashIcon class="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <!-- Description -->
                                    <p v-if="category.description" class="text-sm text-gray-600 mb-4">
                                        {{ category.description }}
                                    </p>

                                    <!-- Statistics -->
                                    <div class="space-y-3">
                                        <!-- Todo Counts -->
                                        <div class="flex items-center justify-between text-sm">
                                            <div class="flex items-center space-x-4">
                                                <div class="flex items-center space-x-1">
                                                    <ClockIcon class="w-4 h-4 text-blue-500" />
                                                    <span class="text-gray-600">{{ category.pending_todos_count }} pending</span>
                                                </div>
                                                <div class="flex items-center space-x-1">
                                                    <CheckCircleIcon class="w-4 h-4 text-green-500" />
                                                    <span class="text-gray-600">{{ category.completed_todos_count }} done</span>
                                                </div>
                                            </div>
                                            <span class="text-gray-500">{{ category.total_todos }} total</span>
                                        </div>

                                        <!-- Progress Bar -->
                                        <div v-if="category.total_todos > 0" class="space-y-2">
                                            <div class="flex justify-between items-center">
                                                <span class="text-xs text-gray-500">Progress</span>
                                                <span :class="['text-xs font-medium px-2 py-1 rounded-full', getCompletionColor(category.completion_percentage)]">
                                                    {{ formatPercentage(category.completion_percentage) }}%
                                                </span>
                                            </div>
                                            <div class="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    :style="{ 
                                                        width: `${category.completion_percentage}%`,
                                                        backgroundColor: category.color 
                                                    }"
                                                    class="h-2 rounded-full transition-all duration-300"
                                                />
                                            </div>
                                        </div>

                                        <!-- Empty State -->
                                        <div v-else class="text-center py-4">
                                            <FolderIcon class="w-8 h-8 mx-auto text-gray-300 mb-2" />
                                            <p class="text-xs text-gray-500">No todos in this category</p>
                                        </div>
                                    </div>

                                    <!-- View Category Button -->
                                    <div class="mt-4 pt-4 border-t border-gray-200">
                                        <Link
                                            :href="route('categories.show', category.id)"
                                            class="block w-full text-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                                        >
                                            View Category
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Empty State -->
                    <div v-else class="px-6 py-12 text-center">
                        <FolderIcon class="w-12 h-12 mx-auto text-gray-300 mb-4" />
                        <h3 class="text-lg font-medium text-gray-900 mb-2">No categories yet</h3>
                        <p class="text-gray-500 mb-6">
                            Create categories to better organize your todos and improve productivity.
                        </p>
                        <Link
                            :href="route('categories.create')"
                            class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
                        >
                            <PlusIcon class="w-4 h-4 mr-2" />
                            Create Category
                        </Link>
                    </div>
                </div>

                <!-- Tips Card -->
                <div v-if="categories.length > 0" class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 class="text-sm font-medium text-blue-900 mb-2">💡 Tips for Categories</h3>
                    <ul class="text-sm text-blue-700 space-y-1">
                        <li>• Use colors that make sense to you (e.g., red for urgent, green for personal)</li>
                        <li>• Keep category names short and descriptive</li>
                        <li>• Drag and drop to reorder categories by importance</li>
                        <li>• Consider creating categories like "Work", "Personal", "Urgent", "Learning"</li>
                    </ul>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>