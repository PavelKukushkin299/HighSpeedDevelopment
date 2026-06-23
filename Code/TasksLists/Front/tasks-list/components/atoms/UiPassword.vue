<template>
  <div
    class="ui-password"
    :class="{ 'ui-password--label-left': labelPosition === 'left' }"
  >
    <template v-if="labelPosition === 'left'">
      <label
        v-if="title"
        :for="inputId"
        class="ui-password__label"
        :style="{ width: labelWidth + 'px' }"
      >
        {{ title }}
      </label>

      <div class="ui-password__field-wrapper">
        <div class="ui-password__field-container">
          <input
            :id="inputId"
            :type="showPassword ? 'text' : 'password'"
            :value="modelValue"
            :placeholder="placeholder"
            :disabled="disabled"
            :class="['ui-password__field', { 'ui-password__field--error': hasError }]"
            :style="{ height: height + 'px' }"
            @input="handleInput"
            @blur="handleBlur"
            @change="handleChange"
          />
          <button
            v-if="modelValue"
            type="button"
            class="ui-password__toggle"
            @mousedown.prevent="toggleVisibility"
            tabindex="-1"
          >
            {{ showPassword ? '🙈' : '👁️' }}
          </button>
        </div>
      </div>

      <p v-if="errorMessage" class="ui-password__error ui-password__error--left">
        {{ errorMessage }}
      </p>
    </template>

    <template v-else>
      <label v-if="title" :for="inputId" class="ui-password__label">
        {{ title }}
      </label>

      <div class="ui-password__field-wrapper">
        <div class="ui-password__field-container">
          <input
            :id="inputId"
            :type="showPassword ? 'text' : 'password'"
            :value="modelValue"
            :placeholder="placeholder"
            :disabled="disabled"
            :class="['ui-password__field', { 'ui-password__field--error': hasError }]"
            :style="{ height: height + 'px' }"
            @input="handleInput"
            @blur="handleBlur"
            @change="handleChange"
          />
          <button
            v-if="modelValue"
            type="button"
            class="ui-password__toggle"
            @mousedown.prevent="toggleVisibility"
            tabindex="-1"
          >
            {{ showPassword ? '🙈' : '👁️' }}
          </button>
        </div>
      </div>

      <p v-if="errorMessage" class="ui-password__error ui-password__error--top">
        {{ errorMessage }}
      </p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue';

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
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  placeholder: '',
  disabled: false,
  errorMessage: '',
  labelPosition: 'top',
  labelWidth: 120,
  height: 56,
});

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'blur'): void;
  (e: 'change', value: string): void;
}

const emit = defineEmits<Emits>();

const showPassword = ref(false);

const toggleVisibility = () => {
  showPassword.value = !showPassword.value;
};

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
/* ====================================================
   СТРУКТУРНЫЕ СТИЛИ
   ==================================================== */

.ui-password {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  margin-bottom: 1.5rem;
  text-align: left;
}

.ui-password__label {
  display: block;
  margin-bottom: 0.4rem;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
}

.ui-password__field-wrapper {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ui-password__field-container {
  position: relative;
  width: 100%;
}

.ui-password__field {
  display: block;
  width: 100%;
  max-width: 100%;
  padding-right: 3rem;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

/* --- СКРЫВАЕМ НАТИВНЫЙ ГЛАЗ ВО ВСЕХ БРАУЗЕРАХ --- */
.ui-password__field::-webkit-reveal-button {
  display: none !important;
}

.ui-password__field::-ms-reveal {
  display: none !important;
}

.ui-password__field:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

/* --- Кастомный глаз --- */
.ui-password__toggle {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  z-index: 2;
}

.ui-password__toggle:focus-visible {
  outline: 2px solid #2c7a6e;
  outline-offset: 2px;
  border-radius: 4px;
}

/* --- Сообщение об ошибке --- */
.ui-password__error--top,
.ui-password__error--left {
  text-align: left;
  margin-top: -0.5rem;
  margin-left: 0.5rem;
}

/* --- Режим "метка слева" --- */
.ui-password--label-left {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem 0.75rem;
  align-items: center;
}

.ui-password--label-left .ui-password__label {
  margin-bottom: 0;
  padding-top: 0;
  text-align: left;
  word-wrap: break-word;
  hyphens: auto;
  align-self: center;
  grid-row: 1;
  grid-column: 1;
}

.ui-password--label-left .ui-password__field-wrapper {
  grid-row: 1;
  grid-column: 2;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ui-password--label-left .ui-password__field {
  width: 100%;
}

.ui-password--label-left .ui-password__error--left {
  grid-row: 2;
  grid-column: 2;
}

/* --- Адаптив --- */
@media (max-width: 550px) {
  .ui-password--label-left {
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: stretch;
  }

  .ui-password--label-left .ui-password__label {
    width: auto !important;
    margin-bottom: 0.4rem;
    align-self: flex-start;
    grid-row: auto;
    grid-column: auto;
  }

  .ui-password--label-left .ui-password__field-wrapper {
    grid-row: auto;
    grid-column: auto;
  }

  .ui-password--label-left .ui-password__error--left {
    grid-row: auto;
    grid-column: auto;
    margin-top: -0.25rem;
    margin-left: 0.5rem;
  }
}
</style>