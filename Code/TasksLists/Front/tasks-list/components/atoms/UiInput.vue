<template>
  <div class="ui-input-wrapper">
    <!-- Метка (title) — отображается только если передана -->
    <label v-if="title" :for="inputId" class="ui-input-title">
      {{ title }}
    </label>

    <!-- Само поле ввода -->
    <input
      :id="inputId"
      v-bind:type="inputType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="['ui-input-field', { 'ui-input-field--error': hasError }]"
      @input="handleInput"
      @blur="handleBlur"
      @change="handleChange"
    />

    <!-- Сообщение об ошибке -->
    <p v-if="errorMessage" class="ui-input-error">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  modelValue: string | number;
  inputType?: string;
  title: string;
  placeholder: string;
  disabled?: boolean;
  errorMessage?: string;
}

const props = withDefaults(defineProps<Props>(), {
  inputType: 'text',
  disabled: false,
  errorMessage: '',
});

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'blur'): void;
  (e: 'change', value: string): void;
}
const emit = defineEmits<Emits>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

const handleBlur = () => {
  emit('blur');
};

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('change', target.value);
};

const hasError = computed(() => !!props.errorMessage);
</script>

<style scoped lang="scss">
.my-component {
}
</style>
