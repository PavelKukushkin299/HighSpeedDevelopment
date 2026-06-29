<template>
  <button
    class="ui-button"
    :class="{ 'ui-button--full-width': fullWidth }"
    :style="{ height: height + 'px' }"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot>Кнопка</slot>
  </button>
</template>

<script setup lang="ts">
interface Props {
  disabled?: boolean;
  height?: number;
  fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  height: 44,
  fullWidth: false,
});

interface Emits {
  (e: 'click', event: MouseEvent): void;
}

const emit = defineEmits<Emits>();

const handleClick = (event: MouseEvent) => {
  if (props.disabled) return;
  emit('click', event);
};
</script>

<style scoped lang="scss">
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 1.5rem;
  border: 1px solid currentColor;
  background: transparent;
  cursor: pointer;
  outline: none;
  user-select: none;
  white-space: nowrap;
  box-sizing: border-box;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  color: inherit;
  text-decoration: none;
}

.ui-button--full-width {
  display: flex;
  width: 100%;
}

.ui-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
  pointer-events: none;
}
</style>