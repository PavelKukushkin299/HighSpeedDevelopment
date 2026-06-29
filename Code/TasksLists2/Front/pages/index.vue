<template>
  <div class="container">
    <AuthForm/>
  </div>
</template>

<script setup lang="ts">
import AuthForm from '~/components/molecules/AuthForm.vue';

</script>

<style lang="scss" scoped>
@use "~/assets/css/theme.scss" as *;

.container {
  padding: 2rem;
}
</style>
