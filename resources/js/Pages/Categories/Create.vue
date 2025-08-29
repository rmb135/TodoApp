<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';
import { ref } from 'vue';
import InputError from '@/Components/InputError.vue';
import InputLabel from '@/Components/InputLabel.vue';
import PrimaryButton from '@/Components/PrimaryButton.vue';
import TextInput from '@/Components/TextInput.vue';
import { SwatchIcon, EyeIcon } from '@heroicons/vue/24/outline';

const form = useForm({
    name: '',
    description: '',
    color: '#3b82f6',
    sort_order: '',
});

const isSubmitting = ref(false);

// Predefined color options
const colorOptions = [
    '#3b82f6', // Blue
    '#ef4444', // Red
    '#10b981', // Green
    '#f59e0b', // Yellow
    '#8b5cf6', // Purple
    '#f97316', // Orange
    '#06b6d4', // Cyan
    '#84cc16', // Lime
    '#ec4899', // Pink
    '#6b7280', // Gray
    '#0891b2', // Sky
    '#7c3aed', // Violet
];

// Select color
const selectColor = (color) => {
    form.color = color;
};

// Submit form
const submit = () => {
    isSubmitting.value = true;
    form.post(route('categories.store'), {
        onSuccess: () => {
            // Will redirect on success
        },
        onError: () => {
            isSubmitting.value = false;
        },
        onFinish: () => {
            isSubmitting.value = false;
        },
    });
};

// Character count for description
const descriptionCharCount = ref(0);
const updateCharCount = () => {
    descriptionCharCount.value = form.description.length;
};
</script>

<template>
    <Head title="Create Category" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-xl font-semibold leading-tight text-gray-800">
                        Create Category
                    </h2>
                    <p class="text-sm text-gray-600 mt-1">
                        Add a new category to organize your todos
                    </p>
                </div>
                <Link 
                    :href="route('categories.index')" 
                    class="text-gray-600 hover:text-gray-900"
                >
                    ← Back to Categories
                </Link>
            </div>
        </template>

        <div class="py-12">
            <div class="max-w-2xl mx-auto sm:px-6 lg:px-8">
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <form @submit.prevent="submit" class="p-6 space-y-6">
                        <!-- Name -->
                        <div>
                            <InputLabel for="name" value="Category Name" required />
                            <TextInput
                                id="name"
                                v-model="form.name"
                                type="text"
                                class="mt-1 block w-full"
                                placeholder="Enter category name..."
                                autocomplete="off"
                                autofocus
                                required
                            />
                            <InputError class="mt-2" :message="form.errors.name" />
                            <p class="mt-1 text-xs text-gray-500">
                                Choose a descriptive name that will help you organize your todos
                            </p>
                        </div>

                        <!-- Description -->
                        <div>
                            <InputLabel for="description" value="Description" />
                            <div class="mt-1">
                                <textarea
                                    id="description"
                                    v-model="form.description"
                                    @input="updateCharCount"
                                    rows="3"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                    placeholder="Describe what this category is for..."
                                />
                                <div class="mt-1 flex justify-end">
                                    <span :class="['text-xs', descriptionCharCount > 500 ? 'text-red-500' : 'text-gray-500']">
                                        {{ descriptionCharCount }}/500 characters
                                    </span>
                                </div>
                            </div>
                            <InputError class="mt-2" :message="form.errors.description" />
                        </div>

                        <!-- Color Picker -->
                        <div>
                            <InputLabel value="Color" required />
                            <div class="mt-2 space-y-4">
                                <!-- Current Color Preview -->
                                <div class="flex items-center space-x-3">
                                    <div
                                        :style="{ backgroundColor: form.color }"
                                        class="w-8 h-8 rounded-full border-2 border-gray-300"
                                    />
                                    <div>
                                        <p class="text-sm font-medium text-gray-700">Selected Color</p>
                                        <p class="text-xs text-gray-500">{{ form.color }}</p>
                                    </div>
                                </div>

                                <!-- Color Options -->
                                <div>
                                    <p class="text-sm font-medium text-gray-700 mb-2">Choose a color:</p>
                                    <div class="grid grid-cols-6 gap-2">
                                        <button
                                            v-for="color in colorOptions"
                                            :key="color"
                                            type="button"
                                            @click="selectColor(color)"
                                            :style="{ backgroundColor: color }"
                                            :class="[
                                                'w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110',
                                                form.color === color ? 'border-gray-900 ring-2 ring-gray-300' : 'border-gray-300'
                                            ]"
                                        >
                                            <span class="sr-only">Select {{ color }}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Custom Color Input -->
                                <div>
                                    <div class="flex items-center space-x-2">
                                        <input
                                            v-model="form.color"
                                            type="color"
                                            class="h-10 w-16 border border-gray-300 rounded cursor-pointer"
                                        />
                                        <div class="flex-1">
                                            <input
                                                v-model="form.color"
                                                type="text"
                                                placeholder="#3b82f6"
                                                class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                            />
                                        </div>
                                    </div>
                                    <p class="mt-1 text-xs text-gray-500">
                                        Or enter a custom hex color code
                                    </p>
                                </div>
                            </div>
                            <InputError class="mt-2" :message="form.errors.color" />
                        </div>

                        <!-- Sort Order -->
                        <div>
                            <InputLabel for="sort_order" value="Sort Order" />
                            <input
                                id="sort_order"
                                v-model="form.sort_order"
                                type="number"
                                min="0"
                                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Leave empty for automatic ordering"
                            />
                            <InputError class="mt-2" :message="form.errors.sort_order" />
                            <p class="mt-1 text-xs text-gray-500">
                                Lower numbers appear first. Leave empty to add at the end.
                            </p>
                        </div>

                        <!-- Preview -->
                        <div v-if="form.name" class="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 class="text-sm font-medium text-gray-900 mb-3 flex items-center">
                                <EyeIcon class="w-4 h-4 mr-2" />
                                Preview
                            </h4>
                            <div class="bg-white border border-gray-200 rounded-lg p-4">
                                <div class="flex items-center space-x-3 mb-2">
                                    <div
                                        :style="{ backgroundColor: form.color }"
                                        class="w-4 h-4 rounded-full"
                                    />
                                    <h3 class="text-lg font-semibold text-gray-900">
                                        {{ form.name }}
                                    </h3>
                                </div>
                                <p v-if="form.description" class="text-sm text-gray-600">
                                    {{ form.description }}
                                </p>
                                <div class="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                                    <span>0 pending</span>
                                    <span>0 completed</span>
                                    <span>0 total</span>
                                </div>
                                <div class="mt-2">
                                    <div class="w-full bg-gray-200 rounded-full h-2">
                                        <div class="h-2 rounded-full w-0" :style="{ backgroundColor: form.color }"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Form Actions -->
                        <div class="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                            <Link
                                :href="route('categories.index')"
                                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                                Cancel
                            </Link>
                            <PrimaryButton
                                type="submit"
                                :class="{ 'opacity-25': form.processing || isSubmitting }"
                                :disabled="form.processing || isSubmitting"
                            >
                                {{ isSubmitting ? 'Creating...' : 'Create Category' }}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>

                <!-- Tips -->
                <div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 class="text-sm font-medium text-blue-900 mb-2">💡 Category Tips</h3>
                    <ul class="text-sm text-blue-700 space-y-1">
                        <li>• Use descriptive names like "Work Projects", "Personal Goals", or "Urgent Tasks"</li>
                        <li>• Choose colors that make sense to you (e.g., red for urgent, green for personal)</li>
                        <li>• Keep names short but meaningful for easy identification</li>
                        <li>• You can always edit the category later if needed</li>
                    </ul>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>