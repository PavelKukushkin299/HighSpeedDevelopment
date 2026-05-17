<template>
  <div class="my-component"></div>
</template>

<script setup lang="ts">
// --- Пропсы ---
interface Props {
  // defineProps<Props>()
}

// --- События ---
interface Emits {
  // (e: 'event-name'): void
}

// const emit = defineEmits<Emits>()

// --- Реактивные данные ---
// const state = ref<string>('')

// --- Методы ---
// const handleClick = () => {}

// --- Вычисляемые свойства ---
// const computedValue = computed(() => '')
</script>

<style scoped lang="scss">
.my-component {
  // стили компонента
}
</style>
