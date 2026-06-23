<template>
  <div 
    class="ui-input" 
    :class="{ 'ui-input--label-left': labelPosition === 'left' }"
  >
    <!-- Режим: метка слева (используем Grid) -->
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

      <!-- Ошибка вынесена отдельно, под всем блоком -->
      <p v-if="errorMessage" class="ui-input__error ui-input__error--left">
        {{ errorMessage }}
      </p>
    </template>

    <!-- Режим: метка сверху (обычный flex) -->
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
  font-size: 0.85rem;
  font-weight: 500;
  color: #1a2c3e;
  margin-bottom: 0.4rem;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
}

/* --- Обёртка для поля (без ошибки) --- */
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
  background: #f9fbfd;
  border: 1px solid #dce3e9;
  border-radius: 1.2rem;
  padding: 0.9rem 1.2rem;
  font-size: 1rem;
  color: #1e2f3c;
  transition: all 0.2s;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
}

.ui-input__field:focus {
  border-color: #2c7a6e;
  box-shadow: 0 0 0 3px rgba(44, 122, 110, 0.12);
  background: #ffffff;
}

.ui-input__field::placeholder {
  color: #9aabba;
  font-weight: 400;
}

.ui-input__field:disabled {
  background: #eef2f5;
  cursor: not-allowed;
  opacity: 0.7;
}

/* --- Ошибка --- */
.ui-input__field--error {
  border-color: #d32f2f;
}

.ui-input__field--error:focus {
  border-color: #d32f2f;
  box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.12);
}

/* --- Сообщение об ошибке: режим "метка сверху" (обычный отступ) --- */
.ui-input__error--top {
  font-size: 0.7rem;
  color: #d32f2f;
  margin-top: 0.25rem;
  margin-left: 0.5rem;
  text-align: left;
}

/* --- Сообщение об ошибке: режим "метка слева" (поднято на 10px) --- */
.ui-input__error--left {
  font-size: 0.7rem;
  color: #d32f2f;
  margin-top: -0.5rem;  /* поднято ближе к полю */
  margin-left: 0.5rem;
  text-align: left;
}

/* --- РЕЖИМ: метка СЛЕВА от поля (используем Grid, но ошибка вне грида) --- */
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

/* --- Ошибка в режиме "слева" — на отдельной строке, под полем --- */
.ui-input--label-left .ui-input__error--left {
  grid-row: 2;
  grid-column: 2;
  margin-top: -0.5rem;
  margin-left: 0.5rem;
}

/* --- Адаптив: на мобильных метка возвращается сверху --- */
@media (max-width: 550px) {
  .ui-input--label-left {
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: stretch;
  }

  .ui-input--label-left .ui-input__label {
    width: auto !important;
    margin-bottom: 0.4rem;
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
    margin-top: 0.25rem; /* на мобильных возвращаем нормальный отступ */
    margin-left: 0.5rem;
  }
}

/* --- Адаптив для поля --- */
@media (max-width: 480px) {
  .ui-input__field {
    padding: 0.75rem 1rem;
  }
}
</style>