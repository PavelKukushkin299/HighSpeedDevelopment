<template>
  <div 
    class="ui-input" 
    :class="{ 'ui-input--label-left': labelPosition === 'left' }"
  >
    <template v-if="labelPosition === 'left'">
      <label 
        v-if="title" 
        :for="inputId" 
        class="ui-input__label"
        :style="{ width: labelWidth + 'px' }"
      >
        {{ title }}
      </label>

      <div class="ui-input__field-wrapper">
        <input
          :id="inputId"
          :type="inputType"
          :value="modelValue"
          :placeholder="placeholder"
          :disabled="disabled"
          :class="['ui-input__field', { 'ui-input__field--error': hasError }]"
          @input="handleInput"
          @blur="handleBlur"
          @change="handleChange"
        />
      </div>

      <p v-if="errorMessage" class="ui-input__error ui-input__error--left">
        {{ errorMessage }}
      </p>
    </template>

    <template v-else>
      <label v-if="title" :for="inputId" class="ui-input__label">
        {{ title }}
      </label>

      <div class="ui-input__field-wrapper">
        <input
          :id="inputId"
          :type="inputType"
          :value="modelValue"
          :placeholder="placeholder"
          :disabled="disabled"
          :class="['ui-input__field', { 'ui-input__field--error': hasError }]"
          @input="handleInput"
          @blur="handleBlur"
          @change="handleChange"
        />
      </div>

      <p v-if="errorMessage" class="ui-input__error ui-input__error--top">
        {{ errorMessage }}
      </p>
    </template>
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
  labelPosition?: 'top' | 'left';
  labelWidth?: number;
}

const props = withDefaults(defineProps<Props>(), {
  inputType: 'text',
  disabled: false,
  errorMessage: '',
  labelPosition: 'top',
  labelWidth: 120,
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
@use '~/assets/css/theme.scss' as *;
/* ====================================================
   1. СТРУКТУРНЫЕ СТИЛИ (не меняются никогда)
   ==================================================== */

/* --- Базовая обёртка --- */
.ui-input {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  margin-bottom: 1.5rem;
  text-align: left;
}

/* --- Метка --- */
.ui-input__label {
  display: block;
  margin-bottom: $gap-label-input;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
}

/* --- Обёртка для поля --- */
.ui-input__field-wrapper {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* --- Поле ввода --- */
.ui-input__field {
  display: block;
  width: 100%;
  max-width: 100%;
  padding: $padding-input;
  outline: none;
  font-family: $font-family-base;
  font-size: $font-size-input;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.ui-input__field:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

/* --- Сообщение об ошибке --- */
.ui-input__error--top,
.ui-input__error--left {
  font-size: $font-size-error;
  text-align: left;
}

/* --- Режим "метка слева" (структура) --- */
.ui-input--label-left {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem 0.75rem;
  align-items: center;
}

.ui-input--label-left .ui-input__label {
  margin-bottom: 0;
  padding-top: 0;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
  align-self: center;
  grid-row: 1;
  grid-column: 1;
}

.ui-input--label-left .ui-input__field-wrapper {
  grid-row: 1;
  grid-column: 2;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ui-input--label-left .ui-input__field {
  width: 100%;
}

.ui-input--label-left .ui-input__error--left {
  grid-row: 2;
  grid-column: 2;
}

/* --- Адаптив (структурный) --- */
@media (max-width: 550px) {
  .ui-input--label-left {
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: stretch;
  }

  .ui-input--label-left .ui-input__label {
    width: auto !important;
    margin-bottom: $gap-label-input;
    align-self: flex-start;
    grid-row: auto;
    grid-column: auto;
  }

  .ui-input--label-left .ui-input__field-wrapper {
    grid-row: auto;
    grid-column: auto;
  }

  .ui-input--label-left .ui-input__error--left {
    grid-row: auto;
    grid-column: auto;
    margin-top: $gap-error-field;
    margin-left: 0.5rem;
  }
}

@media (max-width: 480px) {
  .ui-input__field {
    padding: 0.75rem 1rem;
  }
}


/* ====================================================
   2. ВНЕШНИЕ СТИЛИ (берутся из темы, могут меняться)
   ==================================================== */

/* --- Метка --- */
.ui-input__label {
  color: $color-text-primary;
  font-weight: 500;
  font-size: $font-size-label;
}

/* --- Поле ввода --- */
.ui-input__field {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $border-radius-input;
  color: $color-text-primary;

  &:focus {
    border-color: $color-border-focus;
    box-shadow: 0 0 0 3px $color-primary-light;
    background: $color-background-input;
  }

  &::placeholder {
    color: $color-text-placeholder;
    font-weight: 400;
  }

  &:disabled {
    background: $color-background-input;
  }
}

/* --- Ошибка --- */
.ui-input__field--error {
  border-color: $color-error;

  &:focus {
    border-color: $color-error;
    box-shadow: 0 0 0 3px $color-error-light;
  }
}

/* --- Сообщение об ошибке --- */
.ui-input__error--top {
  color: $color-error;
  margin-top: $gap-error-field;
  margin-left: 0.5rem;
}

.ui-input__error--left {
  color: $color-error;
  margin-top: -0.5rem;
  margin-left: 0.5rem;
}

@media (max-width: 550px) {
  .ui-input__error--left {
    margin-top: $gap-error-field;
  }
}
</style>