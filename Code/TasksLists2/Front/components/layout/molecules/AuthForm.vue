<template>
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
  console.log("handleUiButtonClick");

  if (!validate()) {
    return;
  }

  await login(email.value, password.value);

  if (error.value){
    alert(error.value);
  }
};
</script>
