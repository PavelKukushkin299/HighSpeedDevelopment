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
@use '~/assets/css/theme.scss' as *;

.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background: $button-bg;
  border: none;
  border-radius: $button-border-radius;
  padding: $button-padding 0;
  font-size: $button-font-size;
  font-weight: $button-font-weight;
  color: white;
  cursor: pointer;
  transition: 0.2s;
  font-family: inherit;
  letter-spacing: 0.3px;
  box-shadow: $button-shadow;
  user-select: none;
  box-sizing: border-box;
}

.ui-button:hover:not(:disabled) {
  background: $button-hover-bg;
  transform: scale(0.98);
  box-shadow: $button-hover-shadow;
}

.ui-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
  pointer-events: none;
}

.ui-button--full-width {
  display: flex;
  width: 100%;
}
</style>