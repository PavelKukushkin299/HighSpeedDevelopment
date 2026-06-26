<template>
  <form
    class="auth-form"
    @submit.prevent="handleSubmit"
  >
    <!-- Поле Email -->
    <UiInput
      v-model="email"
      title="Email"
      input-type="email"
      placeholder="hello@example.com"
      :error-message="emailError"
      label-position="top"
      @focus="handleInputFocus"
    />

    <!-- Поле Пароль -->
    <UiPassword
      v-model="password"
      title="Пароль"
      placeholder="••••••••"
      :error-message="passwordError"
      label-position="top"
      @focus="handlePasswordFocus"
    />

    <UiPassword
      v-model="password"
      title="Пароль"
      placeholder="*********"
      :error-message="passwordError"
      label-position="top"
      :label-width="80"
      @focus="handlePasswordFocus"
    />

    <UiPassword
      v-model="password"
      title="Пароль"
      placeholder="*********"
      :error-message="passwordError"
      label-position="top"
      :label-width="80"
      @focus="handlePasswordFocus"
    />

    <!-- Кнопка Войти -->
    <UiButton
      :full-width="true"
      :disabled="loading"
      :height="44"
      @click="handleSubmit"
    >
      {{ loading ? 'Вход...' : 'Войти' }}
    </UiButton>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// --- События ---
interface Emits {
  (e: 'submit', data: { email: string; password: string }): void;
  (e: 'cancel'): void;
}

const emit = defineEmits<Emits>();

// --- Состояние ---
const email = ref('');
const password = ref('');
const loading = ref(false);

// --- Ошибки (ручная валидация) ---
const emailError = ref('');
const passwordError = ref('');

// --- Валидация ---
const validate = (): boolean => {
  let isValid = true;

  // Проверка Email
  if (!email.value.trim()) {
    emailError.value = 'Введите email';
    isValid = false;
  } else if (!email.value.includes('@')) {
    emailError.value = 'Введите корректный email (должен содержать @)';
    isValid = false;
  } else {
    emailError.value = '';
  }

  // Проверка Пароля
  if (!password.value.trim()) {
    passwordError.value = 'Введите пароль';
    isValid = false;
  } else if (password.value.length < 3) {
    passwordError.value = 'Пароль должен содержать минимум 3 символа';
    isValid = false;
  } else {
    passwordError.value = '';
  }

  return isValid;
};

// --- Отправка формы ---
const handleSubmit = async () => {
  // Валидация
  if (!validate()) {
    return;
  }

  // Отправка
  loading.value = true;
  try {
    emit('submit', {
      email: email.value.trim(),
      password: password.value.trim(),
    });
  } catch (error) {
    console.error('Ошибка авторизации:', error);
  } finally {
    loading.value = false;
  }
};

const handlePasswordFocus = () => {
  console.log('handlePasswordFocus');
  passwordError.value = '';
};


const handleInputFocus = () => {
  console.log('handleInputFocus');
  emailError.value = '';
};
</script>

<style scoped lang="scss">
/* ====================================================
   ТОЛЬКО СТРУКТУРНЫЕ СТИЛИ
   ==================================================== */

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
}
</style>
