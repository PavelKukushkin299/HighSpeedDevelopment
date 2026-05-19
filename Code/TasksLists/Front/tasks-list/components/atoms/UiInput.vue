<template>
  <div class="ui-button"></div>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
}
defineProps<Props>();

interface Emits {
  (e: 'update', value: string): void;
}
const emit = defineEmits<Emits>();

// const state = ref<string>('')

// const handleClick = () => {}

// const computedValue = computed(() => '')
</script>

<style scoped lang="scss">
.my-component {
}
</style>
