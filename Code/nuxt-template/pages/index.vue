<template>
  <div class="container">
    <h1>Добро пожаловать в Nuxt 3!</h1>
    <p class="test">SCSS работает!</p>
  </div>
</template>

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
