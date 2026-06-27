<template>
  <form
    class="auth-form"
    @submit.prevent="handleSubmit"
  >
    <UiInput
      v-model="email"
      title="Email"
      input-type="email"
      placeholder="hello@example.com"
      :error-message="emailError"
      label-position="top"
      ,
      @focus="handleUiInputFocus"
    />

    <UiPassword
      v-model="password"
      title="Пароль"
      placeholder="••••••••"
      :error-message="passwordError"
      label-position="top"
      @focus="handleUiPasswordFocus"
    />

    <UiButton
      :full-width="true"
      :disabled="loading"
      :height="44"
    >
      {{ loading ? 'Вход...' : 'Войти' }}
    </UiButton>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuth } from '~/composables/useAuth';

const email = ref('');
const password = ref('');
const emailError = ref('');
const passwordError = ref('');

const { login, loading, error } = useAuth();

const validate = (): boolean => {
  let isValid = true;

  if (!email.value.trim() || !email.value.includes('@')) {
    emailError.value = 'Введите корректный email';
    isValid = false;
  } else {
    emailError.value = '';
  }

  if (!password.value.trim() || password.value.length < 3) {
    passwordError.value = 'Минимум 3 символа';
    isValid = false;
  } else {
    passwordError.value = '';
  }

  return isValid;
};

const handleSubmit = async () => {
  if (!validate()) return;

  // Вызываем авторизацию
  await login(email.value.trim(), password.value.trim());

  // Обрабатываем ошибку из composable
  if (error.value) {
    console.error('Ошибка авторизации:', error.value);
    // Здесь можно показать сообщение пользователю
    // Например: emailError.value = 'Неверный email или пароль';
  } else {
    // ✅ Успех
    console.log('✅ Авторизация успешна');
  }
};

const handleUiInputFocus = () => {
  emailError.value = '';
};

const handleUiPasswordFocus = () => {
  passwordError.value = '';
};
</script>

<style scoped>
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
}
</style>
