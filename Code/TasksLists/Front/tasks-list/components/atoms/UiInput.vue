<template>
  <div class="ui-input-wrapper">
    <!-- Метка (label) — отображается только если передана -->
    <label v-if="label" :for="inputId" class="ui-input-label">
      {{ label }}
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

//interface Emits {
//  (e: 'update', value: string): void;
//}
//const emit = defineEmits<Emits>();

// const state = ref<string>('')

// const handleClick = () => {}

// const computedValue = computed(() => '')

const hasError = computed(() => !!props.errorMessage);
</script>

<style scoped lang="scss">
.my-component {
}
</style>
