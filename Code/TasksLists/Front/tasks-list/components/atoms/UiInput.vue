<template>
  <div class="ui-input">
    <label v-if="title" :for="inputId" class="ui-input__label">
      {{ title }}
    </label>

    <input
      :id="inputId"
      v-bind:type="inputType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="['ui-input__field', { 'ui-input__field--error': hasError }]"
      @input="handleInput"
      @blur="handleBlur"
      @change="handleChange"
    />

    <p v-if="errorMessage" class="ui-input--error">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';

const inputId = useId();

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
.ui-input {
  margin-bottom: 1.5rem;
}

.ui-input__label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: #3e5a6b;
  margin-bottom: 0.5rem;
}

.ui-input__field {
  width: 100%;
  background: #f9fbfd;
  border: 1px solid #dce3e9;
  border-radius: 1.2rem;
  padding: 0.9rem 1.2rem;
  font-size: 1rem;
  color: #1e2f3c;
  transition: all 0.2s;
  outline: none;
  font-family: inherit;
}

.ui-input__field:focus {
    border-color: #2c7a6e;
    box-shadow: 0 0 0 3px rgba(44, 122, 110, 0.12);
    background: #ffffff;
}

@media (max-width: 480px) {
    .input-field {
        padding: 0.75rem 1rem;
    }
}

.ui-input__field--error {
  
}

.ui-input--error {
  
}
</style>