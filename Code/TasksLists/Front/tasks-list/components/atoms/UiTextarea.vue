<template>
  <div
    class="ui-textarea"
    :class="{ 'ui-textarea--label-left': labelPosition === 'left' }"
  >
    <template v-if="labelPosition === 'left'">
      <label
        v-if="title"
        :for="inputId"
        class="ui-textarea__label"
        :style="{ width: labelWidth + 'px' }"
      >
        {{ title }}
      </label>

      <div class="ui-textarea__wrapper">
        <textarea
          :id="inputId"
          :value="modelValue"
          :placeholder="placeholder"
          :disabled="disabled"
          :class="['ui-textarea__field', { 'ui-textarea__field--error': hasError }]"
          :style="{
            height: height + 'px',
            minHeight: minHeight + 'px',
            maxHeight: maxHeight + 'px'
          }"
          @input="handleInput"
          @blur="handleBlur"
          @change="handleChange"
        />
      </div>

      <p v-if="errorMessage" class="ui-textarea__error ui-textarea__error--left">
        {{ errorMessage }}
      </p>
    </template>

    <template v-else>
      <label v-if="title" :for="inputId" class="ui-textarea__label">
        {{ title }}
      </label>

      <div class="ui-textarea__wrapper">
        <textarea
          :id="inputId"
          :value="modelValue"
          :placeholder="placeholder"
          :disabled="disabled"
          :class="['ui-textarea__field', { 'ui-textarea__field--error': hasError }]"
          :style="{
            height: height + 'px',
            minHeight: minHeight + 'px',
            maxHeight: maxHeight + 'px'
          }"
          @input="handleInput"
          @blur="handleBlur"
          @change="handleChange"
        />
      </div>

      <p v-if="errorMessage" class="ui-textarea__error ui-textarea__error--top">
        {{ errorMessage }}
      </p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';

const inputId = useId();

interface Props {
  modelValue: string;
  title?: string;
  placeholder?: string;
  disabled?: boolean;
  errorMessage?: string;
  labelPosition?: 'top' | 'left';
  labelWidth?: number;
  height?: number;
  minHeight?: number;
  maxHeight?: number;
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  placeholder: '',
  disabled: false,
  errorMessage: '',
  labelPosition: 'top',
  labelWidth: 120,
  height: 100,
  minHeight: 100,
  maxHeight: 300,
});

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'blur'): void;
  (e: 'change', value: string): void;
}

const emit = defineEmits<Emits>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);
};

const handleBlur = () => {
  emit('blur');
};

const handleChange = (event: Event) => {
  const target = event.target as HTMLTextAreaElement;
  emit('change', target.value);
};

const hasError = computed(() => !!props.errorMessage);
</script>

<style scoped lang="scss">
.ui-textarea {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  margin-bottom: 1.5rem;
  text-align: left;
}

.ui-textarea__label {
  display: block;
  margin-bottom: 0.4rem;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
}

.ui-textarea__wrapper {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ui-textarea__field {
  display: block;
  width: 100%;
  max-width: 100%;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s ease;
  font-family: inherit;
  resize: vertical;
}

.ui-textarea__field:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.ui-textarea__error--top {
  text-align: left;
  margin-top: 0.25rem;
  margin-left: 0.5rem;
}

.ui-textarea__error--left {
  text-align: left;
  margin-top: -0.5rem;
  margin-left: 0.5rem;
}

.ui-textarea--label-left {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem 0.75rem;
  align-items: flex-start;
}

.ui-textarea--label-left .ui-textarea__label {
  margin-bottom: 0;
  padding-top: 0.5rem;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
  grid-row: 1;
  grid-column: 1;
}

.ui-textarea--label-left .ui-textarea__wrapper {
  grid-row: 1;
  grid-column: 2;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ui-textarea--label-left .ui-textarea__field {
  width: 100%;
}

.ui-textarea--label-left .ui-textarea__error--left {
  grid-row: 2;
  grid-column: 2;
}

@media (max-width: 550px) {
  .ui-textarea--label-left {
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: stretch;
  }

  .ui-textarea--label-left .ui-textarea__label {
    width: auto !important;
    margin-bottom: 0.4rem;
    padding-top: 0;
    grid-row: auto;
    grid-column: auto;
  }

  .ui-textarea--label-left .ui-textarea__wrapper {
    grid-row: auto;
    grid-column: auto;
  }

  .ui-textarea--label-left .ui-textarea__error--left {
    grid-row: auto;
    grid-column: auto;
    margin-top: 0.25rem;
    margin-left: 0.5rem;
  }
}
</style>