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
  await new Promise(resolve => setTimeout(resolve, 1500));
  //await sleep(1500);

  console.log('✅ Авторизация завершена');
};

const handleCancel = () => {
  console.log('Отмена авторизации');
};
</script>
