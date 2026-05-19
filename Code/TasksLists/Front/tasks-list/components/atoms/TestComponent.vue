<template>
  <div class="ui-input-wrapper">
    <!-- Метка (label) — отображается только если передана -->
    <label v-if="label" :for="inputId" class="ui-input-label">
      {{ label }}
    </label>

    <!-- Само поле ввода -->

    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      class="ui-input-field"
      :class="{ 'ui-input-field--error': hasError }"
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

// --- Пропсы (входные параметры) ---
interface Props {
  modelValue: string | number; // значение для v-model
  label?: string; // текст метки (опционально)
  type?: string; // тип поля: text, email, password и т.д.
  placeholder?: string; // плейсхолдер
  disabled?: boolean; // заблокировано?
  errorMessage?: string; // сообщение об ошибке (снаружи)
}

// --- События (что компонент может эмитить наружу) ---
interface Emits {
  (e: 'update:modelValue', value: string): void; // стандартное событие для v-model
  (e: 'blur'): void; // событие при потере фокуса
}

// --- Настройка пропсов и событий ---
const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  errorMessage: '',
});

const emit = defineEmits<Emits>();

// --- Генерация уникального id для связи label и input ---
// (используем random, чтобы не конфликтовать между разными инпутами на одной странице)
const inputId = `ui-input-${Math.random().toString(36).substring(2, 9)}`;

// --- Вычисляем, есть ли ошибка (для стилизации) ---
const hasError = computed(() => !!props.errorMessage);

// --- Обработчик ввода текста ---
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

// --- Обработчик потери фокуса ---
const handleBlur = () => {
  emit('blur');
};
</script>

<style scoped lang="scss">
/* --- Обёртка --- */
.ui-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}

/* --- Метка --- */
.ui-input-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: #3e5a6b;
}

/* --- Поле ввода --- */
.ui-input-field {
  width: 100%;
  background: #f9fbfd;
  border: 1px solid #dce3e9;
  border-radius: 1rem;
  padding: 0.9rem 1.2rem;
  font-size: 1rem;
  color: #1e2f3c;
  transition: all 0.2s ease;
  outline: none;
  font-family: inherit;

  &:focus {
    border-color: #2c7a6e;
    box-shadow: 0 0 0 3px rgba(44, 122, 110, 0.12);
    background: #ffffff;
  }

  &::placeholder {
    color: #9aabba;
    font-weight: 400;
  }

  &:disabled {
    background: #eef2f5;
    cursor: not-allowed;
    opacity: 0.7;
  }
  /* --- Состояние ошибки --- */
  &--error {
    border-color: #d32f2f;

    &:focus {
      border-color: #d32f2f;
      box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.12);
    }
  }
}

/* --- Сообщение об ошибке --- */
.ui-input-error {
  font-size: 0.7rem;
  color: #d32f2f;
  margin-top: 0.25rem;
  margin-left: 0.5rem;
}
</style>
