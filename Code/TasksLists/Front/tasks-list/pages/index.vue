/** eslint-disable vue/no-undef-components */
<template>
  <div class="container">
    <h1>Добро пожаловать в Nuxt 3!</h1>
    <p class="test">SCSS работает!</p>

    <div style="padding: 2rem; max-width: 400px">
      <h2>Тест UiInput</h2>

      <UiTestInput
        v-model="testValue"
        title="Email"
        type="email"
        placeholder="example@mail.ru"
        error-message=""
        @blur="handleBlur"
        @change="handleChange"
      />
      
      <p style="margin-top: 1rem">Значение: {{ testValue }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
/*import UiInput from '@/components/atoms/UiInput.vue';*/
/*import { ref } from 'vue';*/

const testValue = ref('');

const handleBlur = () => {
  console.log('blur');
};

const handleChange = (value: string) => {
  console.log('change', value);
};
</script>

<style lang="scss" scoped>
@use '~/assets/css/theme.scss' as *;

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
