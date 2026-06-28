<template>
  <div class="container">
    <AuthForm>
      
    </AuthForm>
  </div>
</template>

<script setup lang="ts">
import AuthForm from '~/components/molecules/AuthForm.vue';

</script>

<style lang="scss" scoped>
@use "~/assets/css/theme.scss" as *;

.container {
  text-align: center;
  padding: 2rem;
}

.test {
  color: $primary-color;
  color: $primary-color;
  margin-top: 1rem;
}
</style>
