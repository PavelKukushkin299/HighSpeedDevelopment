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
          :style="{ height: height + 'px' }"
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
          :style="{ height: height + 'px' }"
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
  title?: string;
  placeholder?: string;
  disabled?: boolean;
  errorMessage?: string;
  labelPosition?: 'top' | 'left';
  labelWidth?: number;
  height?: number; // высота поля в пикселях
}

const props = withDefaults(defineProps<Props>(), {
  inputType: 'text',
  title: '',
  placeholder: '',
  disabled: false,
  errorMessage: '',
  labelPosition: 'top',
  labelWidth: 120,
  height: 40, // значение по умолчанию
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
   ТОЛЬКО СТРУКТУРНЫЕ СТИЛИ
   ==================================================== */

.ui-input {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  margin-bottom: 1.5rem;
  text-align: left;
}

.ui-input__label {
  display: block;
  margin-bottom: $gap-label-input;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
}

.ui-input__field-wrapper {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ui-input__field {
  display: block;
  width: 100%;
  max-width: 100%;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.ui-input__field:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

/* --- Сообщение об ошибке (поднято на 10px) --- */
.ui-input__error--top,
.ui-input__error--left {
  text-align: left;
  margin-top: -0.5rem;  /* поднято на ~8-10px */
  margin-left: 0.5rem;
}

/* --- Режим "метка слева" --- */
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

/* --- Адаптив --- */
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
    margin-top: -0.25rem;  /* на мобильных поднимаем чуть меньше */
    margin-left: 0.5rem;
  }
}

@media (max-width: 480px) {
  /* при необходимости */
}
</style>