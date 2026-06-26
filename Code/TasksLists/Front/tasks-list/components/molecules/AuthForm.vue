<template>
  <div class="auth-form">
    <UiInput
      v-model="email"
      title="Email"
      type="text"
      placeholder="example@mail.ru"
      :error-message="emailError"
      @focus="handleInputFocus"
    />

    <UiPassword
      v-model="password"
      title="Пароль"
      placeholder="*********"
      :error-message="passwordError"
      :label-width="80"
      @focus="handlePasswordFocus"
    />

    <UiButton
      :disabled="false"
      :full-width="true"
      @click="handleButtonClick"
    >
      {{ loading ? 'Вход...' : 'Войти' }}
    </UiButton>
  </div>
</template>

<script setup lang="ts">
interface Emits {
  (e: 'submit', data: { email: string; password: string }): void;
  (e: 'cancel'): void;
}
const emit = defineEmits<Emits>();

const emailError = ref('');
const passwordError = ref('');
const loading = ref(false);
let email = '';
let password = '';

const validate = () => {
  if (!email) {
    emailError.value = 'Укажите E-mail';
    return false;
  } else if (!email.includes('@')) {
    emailError.value = 'Укажите валидный E-mail';
    return false;
  } else {
    emailError.value = '';
  }

  if (!password) {
    passwordError.value = 'Укажите пароль';
    return false;
  } else if (password.length < 3) {
    passwordError.value = 'Длинна пароля не может быть меньше 3-х символов';
    return false;
  } else {
    passwordError.value = '';
  }

  return true;
};

const handleButtonClick = () => {
  console.log(`email: ${email}; password: ${password}`);

  if (!validate()) {
    return;
  }

  loading.value = true;
  try {
    emit('submit', { email: email, password: password });
  } catch (error) {
    console.error('Ошибка авторизации:', error);
  } finally {
    loading.value = false;
  }
};

const handleInputFocus = () => {
  emailError.value = '';
};

const handlePasswordFocus = () => {
  passwordError.value = '';
};
</script>

<style scoped lang="scss">
@use '~/assets/css/theme.scss' as *;
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
}
</style>
