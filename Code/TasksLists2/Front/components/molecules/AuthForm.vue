<template>
  <UiInput
    v-model="email"
    title="Email"
    type="text"
    placeholder="example@mail.ru"
    :error-message="inputErrorMessage"
    @focus="handleInputFocus"
  />

  <UiPassword
    v-model="password"
    title="Пароль"
    placeholder="*********"
    :error-message="passwordErrorMessage"
    label-position="top"
    :label-width="80"
    @focus="handlePasswordFocus"
  />

  <UiButton
    :disabled="loading"
    :full-width="true"
    @click="handleButtonSubmitClick"
  >
    {{ !loading ? "Войти" : "Вход..." }}
  </UiButton>
</template>

<script setup lang="ts">
import UiInput from "@/components/atoms/UiInput.vue";
import UiPassword from "@/components/atoms/UiPassword.vue";
import UiButton from "@/components/atoms/UiButton.vue";
import { useAuth } from "@/composables/useAuth";

const email = ref("");
const password = ref("");
const inputErrorMessage = ref("");
const passwordErrorMessage = ref("");
const { loading, error, login } = useAuth();

const validate = () : boolean => {
  let result = true;

  if (!email) {
    inputErrorMessage.value = "E-mail neded.";
    result = false;
  } else if (!email.value.includes("@")) {
    inputErrorMessage.value = "E-mail no valid.";
    result = false;
  }

  if (!password) {
    passwordErrorMessage.value = "E-mail neded.";
    result = false;
  } else if (password.value.length < 3) {
    passwordErrorMessage.value = "Password length no correct.";
    result = false;
  }

  return result;
};

const handleInputFocus = () => {
  inputErrorMessage.value = "";
};

const handlePasswordFocus = () => {
  passwordErrorMessage.value = "";
};

const handleButtonSubmitClick = async () => {
  console.log(`email: ${email.value}; password ${password.value}`);

  if (!validate()) {
    return;
  }

  await login(email.value.trim(), password.value.trim());
  if (error.value) {
    alert(error.value);
  }
};
</script>
