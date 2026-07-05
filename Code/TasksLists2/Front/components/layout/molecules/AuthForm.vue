<template>
  <div class="auth-card">
    <h1 class="auth-title">Добро пожаловать</h1>
    <p class="subhead">Войдите, чтобы продолжить</p>

    <UiInput
      v-model="email"
      title="Email"
      type="text"
      placeholder="example@mail.ru"
      :error-message="errorEmail"
      @focus="handleUiInputFocus"
    />

    <UiPassword
      v-model="password"
      title="Пароль"
      placeholder="*********"
      :error-message="errorPassword"
      label-position="top"
      :label-width="80"
      @focus="handleUiPasswordFocus"
    />

    <UiButton
      :disabled="loading"
      :full-width="true"
      @click="handleUiButtonClick"
      :height="44"
    >
      {{ loading ? "Вход..." : "Войти" }}
    </UiButton>

    <div class="demo-hint">
      ✨ Прототип — светлая тема (без жёлтого/красного)
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from "@/composables/useUserAuth";

const email = ref("");
const password = ref("");
const errorEmail = ref("");
const errorPassword = ref("");
const { login, error, loading } = useAuth();

const handleUiInputFocus = () => {
  errorEmail.value = "";
};

const handleUiPasswordFocus = () => {
  errorPassword.value = "";
};

const validate = () => {
  let res = true;

  if (!email.value) {
    errorEmail.value = "Email is empty";
    res = false;
  }

  if (!password.value) {
    errorPassword.value = "Password is empty";
    res = false;
  }

  return res;
};

const handleUiButtonClick = async () => {
  if (!validate()) {
    return;
  }

  await login(email.value, password.value);

  if (error.value) {
    alert(error.value);
  }
};
</script>

<style scoped lang="scss">
@use '~/assets/css/theme.scss' as *;

.auth-card {
  background: $card-bg;
  width: 100%;
  max-width: 420px;
  padding: 2rem 1.75rem;
  border-radius: $border-radius;
  box-shadow: $card-shadow;
  transition: $transition;
  border: 1px solid #e9edf2;
  margin: 0 auto;
}

.auth-title {
  font-size: 1.9rem;
  font-weight: 600;
  letter-spacing: -0.3px;
  color: #1a2c3e;
  margin-bottom: 0.25rem;
}

.subhead {
  font-size: 0.85rem;
  color: #5b6f82;
  margin-bottom: 2rem;
  border-left: $subhead-border;
  padding-left: 0.75rem;
}

.demo-hint {
  text-align: center;
  margin-top: 2rem;
  font-size: 0.7rem;
  color: #8f9eac;
  border-top: 1px solid #e6eaef;
  padding-top: 1.5rem;
}
</style>