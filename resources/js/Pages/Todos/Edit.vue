<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';
import { ref, watch, onMounted } from 'vue';
import InputError from '@/Components/InputError.vue';
import InputLabel from '@/Components/InputLabel.vue';
import PrimaryButton from '@/Components/PrimaryButton.vue';
import SecondaryButton from '@/Components/SecondaryButton.vue';
import TextInput from '@/Components/TextInput.vue';
import {
    XMarkIcon,
    PlusIcon,
    CalendarIcon,
    TagIcon,
    CheckCircleIcon,
    ClockIcon,
} from '@heroicons/vue/24/outline';

const props = defineProps({
    todo: Object,
    categories: Array,
    priorities: Object,
});

const form = useForm({
    title: props.todo.title,
    description: props.todo.description || '',
    category_id: props.todo.category_id || '',
    priority: props.todo.priority,
    due_date: props.todo.due_date ? formatDateTimeLocal(props.todo.due_date) : '',
    is_completed: props.todo.is_completed,
    tags: props.todo.tags || [],
});

const newTag = ref('');
const isSubmitting = ref(false);

// Add tag
const addTag = () => {
    const tag = newTag.value.trim();
    if (tag && !form.tags.includes(tag)) {
        form.tags.push(tag);
        newTag.value = '';
    }
};

// Remove tag
const removeTag = (index) => {
    form.tags.splice(index, 1);
};

// Handle tag input keypress
const handleTagKeyPress = (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addTag();
    } else if (event.key === ',' || event.key === ';') {
        event.preventDefault();
        addTag();
    }
};

// Submit form
const submit = () => {
    isSubmitting.value = true;
    form.put(route('todos.update', props.todo.id), {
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

// Format datetime-local input
function formatDateTimeLocal(date) {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

// Get current datetime for min attribute
const getCurrentDateTime = () => {
    return formatDateTimeLocal(new Date());
};

// Priority colors for preview
const getPriorityColor = (priority) => {
    const colors = {
        high: 'text-red-600 bg-red-100 border-red-200',
        medium: 'text-yellow-600 bg-yellow-100 border-yellow-200',
        low: 'text-green-600 bg-green-100 border-green-200',
    };
    return colors[priority] || 'text-gray-600 bg-gray-100 border-gray-200';
};

// Character count for description
const descriptionCharCount = ref(form.description.length);
watch(() => form.description, (value) => {
    descriptionCharCount.value = value.length;
});

// Format display date
const formatDisplayDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
};

// Toggle completion status
const toggleCompletion = () => {
    form.is_completed = !form.is_completed;
};
</script>

<template>
    <Head title="Edit Todo" />

    <AuthenticatedLayout>
        <template #header>
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-xl font-semibold leading-tight text-gray-800">
                        Edit Todo
                    </h2>
                    <p class="text-sm text-gray-600 mt-1">
                        Update your todo item
                    </p>
                </div>
                <div class="flex items-center space-x-3">
                    <Link 
                        :href="route('todos.show', todo.id)" 
                        class="text-gray-600 hover:text-gray-900"
                    >
                        View
                    </Link>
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
            <div class="max-w-2xl mx-auto sm:px-6 lg:px-8">
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <!-- Current Status Banner -->
                    <div :class="['px-6 py-4 border-b border-gray-200', todo.is_completed ? 'bg-green-50' : 'bg-blue-50']">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <CheckCircleIcon v-if="todo.is_completed" class="w-6 h-6 text-green-600" />
                                <ClockIcon v-else class="w-6 h-6 text-blue-600" />
                                <div>
                                    <p :class="['text-sm font-medium', todo.is_completed ? 'text-green-800' : 'text-blue-800']">
                                        {{ todo.is_completed ? 'Completed' : 'Pending' }}
                                    </p>
                                    <p :class="['text-xs', todo.is_completed ? 'text-green-600' : 'text-blue-600']">
                                        {{ todo.is_completed ? `Completed ${formatDisplayDate(todo.completed_at)}` : 'This todo is still pending' }}
                                    </p>
                                </div>
                            </div>
                            <button
                                @click="toggleCompletion"
                                :class="[
                                    'inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md',
                                    form.is_completed 
                                        ? 'text-blue-700 bg-blue-100 hover:bg-blue-200' 
                                        : 'text-green-700 bg-green-100 hover:bg-green-200'
                                ]"
                            >
                                {{ form.is_completed ? 'Mark as Pending' : 'Mark as Complete' }}
                            </button>
                        </div>
                    </div>

                    <form @submit.prevent="submit" class="p-6 space-y-6">
                        <!-- Title -->
                        <div>
                            <InputLabel for="title" value="Title" required />
                            <TextInput
                                id="title"
                                v-model="form.title"
                                type="text"
                                class="mt-1 block w-full"
                                placeholder="Enter todo title..."
                                autocomplete="off"
                                autofocus
                                required
                            />
                            <InputError class="mt-2" :message="form.errors.title" />
                        </div>

                        <!-- Description -->
                        <div>
                            <InputLabel for="description" value="Description" />
                            <div class="mt-1">
                                <textarea
                                    id="description"
                                    v-model="form.description"
                                    rows="4"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                    placeholder="Describe your todo in detail..."
                                />
                                <div class="mt-1 flex justify-end">
                                    <span :class="['text-xs', descriptionCharCount > 1000 ? 'text-red-500' : 'text-gray-500']">
                                        {{ descriptionCharCount }}/1000 characters
                                    </span>
                                </div>
                            </div>
                            <InputError class="mt-2" :message="form.errors.description" />
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <!-- Category -->
                            <div>
                                <InputLabel for="category_id" value="Category" />
                                <select
                                    id="category_id"
                                    v-model="form.category_id"
                                    class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                >
                                    <option value="">No category</option>
                                    <option 
                                        v-for="category in categories" 
                                        :key="category.id" 
                                        :value="category.id"
                                    >
                                        {{ category.name }}
                                    </option>
                                </select>
                                <InputError class="mt-2" :message="form.errors.category_id" />
                                <p class="mt-1 text-xs text-gray-500">
                                    Current: {{ todo.category?.name || 'No category' }}
                                </p>
                            </div>

                            <!-- Priority -->
                            <div>
                                <InputLabel for="priority" value="Priority" required />
                                <select
                                    id="priority"
                                    v-model="form.priority"
                                    class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                    required
                                >
                                    <option 
                                        v-for="(label, value) in priorities" 
                                        :key="value" 
                                        :value="value"
                                    >
                                        {{ label }}
                                    </option>
                                </select>
                                <div class="mt-2">
                                    <span :class="['inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', getPriorityColor(form.priority)]">
                                        {{ priorities[form.priority] }} Priority
                                    </span>
                                </div>
                                <InputError class="mt-2" :message="form.errors.priority" />
                            </div>
                        </div>

                        <!-- Due Date -->
                        <div>
                            <InputLabel for="due_date" value="Due Date" />
                            <div class="mt-1 relative">
                                <input
                                    id="due_date"
                                    v-model="form.due_date"
                                    type="datetime-local"
                                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                />
                                <CalendarIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                            </div>
                            <div class="mt-1 flex justify-between text-xs text-gray-500">
                                <span>Leave empty if there's no specific deadline</span>
                                <span v-if="todo.due_date">
                                    Original: {{ formatDisplayDate(todo.due_date) }}
                                </span>
                            </div>
                            <InputError class="mt-2" :message="form.errors.due_date" />
                        </div>

                        <!-- Completion Status -->
                        <div>
                            <InputLabel value="Status" />
                            <div class="mt-2">
                                <label class="flex items-center">
                                    <input
                                        v-model="form.is_completed"
                                        type="checkbox"
                                        class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                    />
                                    <span class="ml-2 text-sm text-gray-700">
                                        Mark as completed
                                    </span>
                                </label>
                            </div>
                            <InputError class="mt-2" :message="form.errors.is_completed" />
                        </div>

                        <!-- Tags -->
                        <div>
                            <InputLabel for="tags" value="Tags" />
                            <div class="mt-1">
                                <!-- Tag Input -->
                                <div class="flex items-center space-x-2 mb-3">
                                    <div class="relative flex-1">
                                        <input
                                            v-model="newTag"
                                            @keydown="handleTagKeyPress"
                                            type="text"
                                            placeholder="Add tags (press Enter or comma to add)"
                                            class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 pl-8"
                                        />
                                        <TagIcon class="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    </div>
                                    <button
                                        type="button"
                                        @click="addTag"
                                        class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                                    >
                                        <PlusIcon class="w-4 h-4" />
                                    </button>
                                </div>

                                <!-- Existing Tags -->
                                <div v-if="form.tags.length > 0" class="flex flex-wrap gap-2">
                                    <span
                                        v-for="(tag, index) in form.tags"
                                        :key="index"
                                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                                    >
                                        {{ tag }}
                                        <button
                                            type="button"
                                            @click="removeTag(index)"
                                            class="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-primary-600 hover:bg-primary-200 hover:text-primary-800 focus:outline-none"
                                        >
                                            <XMarkIcon class="w-3 h-3" />
                                        </button>
                                    </span>
                                </div>

                                <p class="mt-2 text-xs text-gray-500">
                                    Original tags: {{ todo.tags && todo.tags.length > 0 ? todo.tags.join(', ') : 'None' }}
                                </p>
                            </div>
                            <InputError class="mt-2" :message="form.errors.tags" />
                        </div>

                        <!-- Preview Card -->
                        <div v-if="form.title" class="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 class="text-sm font-medium text-gray-900 mb-2">Preview</h4>
                            <div class="bg-white border border-gray-200 rounded-lg p-4">
                                <div class="flex items-start space-x-3">
                                    <CheckCircleIcon v-if="form.is_completed" class="w-5 h-5 text-green-600 mt-0.5" />
                                    <div v-else class="w-5 h-5 border-2 border-gray-300 rounded-full mt-0.5"></div>
                                    <div class="flex-1">
                                        <h3 :class="['text-sm font-medium', form.is_completed ? 'line-through text-gray-500' : 'text-gray-900']">
                                            {{ form.title }}
                                        </h3>
                                        <p v-if="form.description" :class="['text-sm mt-1', form.is_completed ? 'line-through text-gray-400' : 'text-gray-600']">
                                            {{ form.description }}
                                        </p>
                                        <div class="flex items-center space-x-3 mt-2">
                                            <span :class="['inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', getPriorityColor(form.priority)]">
                                                {{ priorities[form.priority] }}
                                            </span>
                                            <span v-if="form.category_id" class="text-xs text-gray-500">
                                                {{ categories.find(c => c.id == form.category_id)?.name }}
                                            </span>
                                            <span v-if="form.due_date" class="text-xs text-gray-500">
                                                <CalendarIcon class="w-3 h-3 inline mr-1" />
                                                {{ new Date(form.due_date).toLocaleDateString() }}
                                            </span>
                                        </div>
                                        <div v-if="form.tags.length > 0" class="flex flex-wrap gap-1 mt-2">
                                            <span
                                                v-for="tag in form.tags"
                                                :key="tag"
                                                class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                                            >
                                                {{ tag }}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Form Actions -->
                        <div class="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                            <Link
                                :href="route('todos.index')"
                                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                                Cancel
                            </Link>
                            <PrimaryButton
                                type="submit"
                                :class="{ 'opacity-25': form.processing || isSubmitting }"
                                :disabled="form.processing || isSubmitting"
                            >
                                {{ isSubmitting ? 'Updating...' : 'Update Todo' }}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>