<template>
  <div class="ui-component-class"></div>

  <label v-if="label" :for="inputId" class="ui-label">
    {{ label }}
  </label>

  <input
    :id="inputId"
    v-bind:type="inputType"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="['ui-input', { 'ui-input---error': hasError }]"
    @input="handleInput"
    @blur="handleBlur"
    @change="handleChange"
  />

  <p v-if="message" class="ui-message">
    {{ message }}
  </p>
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

const hasError = computed(() => !!props.errorMessage);
</script>

<style scoped lang="scss">
.ui-component-class {
}
</style>
