<script setup>
import { computed } from 'vue';

const props = defineProps({
    on: {
        type: Boolean,
        default: false,
    },
});

const show = computed(() => props.on);
</script>

<template>
    <div>
        <Transition
            enter-active-class="transition ease-in-out"
            enter-from-class="opacity-0"
            leave-active-class="transition ease-in-out"
            leave-to-class="opacity-0"
        >
            <div v-show="show" class="text-sm text-gray-600">
                <slot />
            </div>
        </Transition>
    </div>
</template>