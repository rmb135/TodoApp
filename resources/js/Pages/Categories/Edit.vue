<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router, useForm } from '@inertiajs/vue3';
import { ref } from 'vue';
import {
    ArrowLeftIcon,
    SwatchIcon,
    CheckIcon,
    ExclamationTriangleIcon,
} from '@heroicons/vue/24/outline';

const props = defineProps({
    category: Object,
});

// Form for updating category
const form = useForm({
    name: props.category.name,
    description: props.category.description || '',
    color: props.category.color,
});

// Available colors
const colors = [
    '#3B82F6', // Blue
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#EF4444', // Red
    '#8B5CF6', // Violet
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#84CC16', // Lime
    '#F97316', // Orange
    '#6366F1', // Indigo
    '#14B8A6', // Teal
    '#F43F5E', // Rose
];

const isSubmitting = ref(false);

// Submit form
const submit = () => {
    if (isSubmitting.value) return;
    
    isSubmitting.value = true;
    
    form.put(route('categories.update', props.category.id), {
        preserveScroll: true,
        onSuccess: () => {
            router.visit(route('categories.index'));
        },
        onError: () => {
            isSubmitting.value = false;
        },
        onFinish: () => {
            isSubmitting.value = false;
        },
    });
};

// Select color
const selectColor = (color) => {
    form.color = color;
};

// Generate random color
const generateRandomColor = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    form.color = randomColor;
};
</script>

<template>
    <Head title="Edit Category" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex items-center space-x-4">
                <Link
                    :href="route('categories.index')"
                    class="text-gray-500 hover:text-gray-700 transition-colors"
                >
                    <ArrowLeftIcon class="w-5 h-5" />
                </Link>
                <div>
                    <h2 class="text-xl font-semibold leading-tight text-gray-800">
                        Edit Category
                    </h2>
                    <p class="text-sm text-gray-600 mt-1">
                        Update category details and organization
                    </p>
                </div>
            </div>
        </template>

        <div class="py-12">
            <div class="max-w-2xl mx-auto sm:px-6 lg:px-8">
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <form @submit.prevent="submit" class="space-y-6">
                        <!-- Category Name -->
                        <div>
                            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                                Category Name *
                            </label>
                            <input
                                id="name"
                                v-model="form.name"
                                type="text"
                                required
                                maxlength="255"
                                class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                placeholder="e.g., Work, Personal, Urgent"
                                :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': form.errors.name }"
                            />
                            <div v-if="form.errors.name" class="mt-1 text-sm text-red-600 flex items-center">
                                <ExclamationTriangleIcon class="w-4 h-4 mr-1" />
                                {{ form.errors.name }}
                            </div>
                            <p class="mt-1 text-xs text-gray-500">
                                Keep it short and descriptive (max 255 characters)
                            </p>
                        </div>

                        <!-- Description -->
                        <div>
                            <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                v-model="form.description"
                                rows="3"
                                maxlength="500"
                                class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Optional description for this category..."
                                :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': form.errors.description }"
                            />
                            <div v-if="form.errors.description" class="mt-1 text-sm text-red-600 flex items-center">
                                <ExclamationTriangleIcon class="w-4 h-4 mr-1" />
                                {{ form.errors.description }}
                            </div>
                            <p class="mt-1 text-xs text-gray-500">
                                {{ form.description?.length || 0 }}/500 characters
                            </p>
                        </div>

                        <!-- Color Selection -->
                        <div>
                            <div class="flex items-center justify-between mb-3">
                                <label class="block text-sm font-medium text-gray-700">
                                    Category Color *
                                </label>
                                <button
                                    type="button"
                                    @click="generateRandomColor"
                                    class="text-xs text-primary-600 hover:text-primary-700 font-medium"
                                >
                                    Random Color
                                </button>
                            </div>

                            <!-- Current Color Preview -->
                            <div class="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                                <div
                                    :style="{ backgroundColor: form.color }"
                                    class="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                                />
                                <div>
                                    <p class="text-sm font-medium text-gray-900">Selected Color</p>
                                    <p class="text-xs text-gray-500">{{ form.color }}</p>
                                </div>
                            </div>

                            <!-- Color Palette -->
                            <div class="grid grid-cols-6 gap-3">
                                <button
                                    v-for="color in colors"
                                    :key="color"
                                    type="button"
                                    @click="selectColor(color)"
                                    :style="{ backgroundColor: color }"
                                    :class="[
                                        'w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
                                        form.color === color ? 'border-gray-800 shadow-lg' : 'border-white shadow-sm'
                                    ]"
                                >
                                    <CheckIcon
                                        v-if="form.color === color"
                                        class="w-5 h-5 text-white mx-auto"
                                    />
                                </button>
                            </div>

                            <div v-if="form.errors.color" class="mt-2 text-sm text-red-600 flex items-center">
                                <ExclamationTriangleIcon class="w-4 h-4 mr-1" />
                                {{ form.errors.color }}
                            </div>
                        </div>

                        <!-- Preview -->
                        <div class="bg-gray-50 rounded-lg p-4">
                            <h4 class="text-sm font-medium text-gray-700 mb-3">Preview</h4>
                            <div class="bg-white border border-gray-200 rounded-lg p-4">
                                <div class="flex items-center space-x-3">
                                    <div
                                        :style="{ backgroundColor: form.color }"
                                        class="w-4 h-4 rounded-full"
                                    />
                                    <div>
                                        <h3 class="text-base font-semibold text-gray-900">
                                            {{ form.name || 'Category Name' }}
                                        </h3>
                                        <p v-if="form.description" class="text-sm text-gray-600 mt-1">
                                            {{ form.description }}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Form Actions -->
                        <div class="flex items-center justify-between pt-6 border-t border-gray-200">
                            <Link
                                :href="route('categories.index')"
                                class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Cancel
                            </Link>
                            
                            <div class="flex items-center space-x-3">
                                <Link
                                    :href="route('categories.show', category.id)"
                                    class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                                >
                                    View Category
                                </Link>
                                
                                <button
                                    type="submit"
                                    :disabled="form.processing || isSubmitting || !form.name.trim()"
                                    class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
                                >
                                    <SwatchIcon v-if="!form.processing && !isSubmitting" class="w-4 h-4 mr-2" />
                                    <div v-if="form.processing || isSubmitting" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    {{ form.processing || isSubmitting ? 'Updating...' : 'Update Category' }}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>

                <!-- Usage Tips -->
                <div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 class="text-sm font-medium text-blue-900 mb-2">💡 Category Tips</h3>
                    <ul class="text-sm text-blue-700 space-y-1">
                        <li>• Choose a color that represents the category's theme or priority</li>
                        <li>• Keep names short but descriptive for better organization</li>
                        <li>• Use descriptions to clarify the category's purpose</li>
                        <li>• Consider your workflow when naming categories</li>
                    </ul>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>