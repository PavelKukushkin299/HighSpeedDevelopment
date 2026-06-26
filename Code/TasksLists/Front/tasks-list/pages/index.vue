<template>
  <AuthForm
    @submit="handleLogin"
    @cancel="handleCancel"
  />
</template>

<script setup lang="ts">
const handleLogin = async (data: { email: string; password: string }) => {
  console.log('Авторизация:', data);
  // Здесь будет запрос к API
};

const handleCancel = () => {
  console.log('Отмена авторизации');
};
</script>
