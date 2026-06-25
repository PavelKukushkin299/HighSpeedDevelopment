<template>
  <div class="my-header">
    <h1>Добро пожаловать в Nuxt 3</h1>
    <div>
      <p class="first">SCSS работает</p>

      <h2 class="ui-input">Test UiInput</h2>

      <UiTextarea
        v-model="testValue"
        title="Описание"
        placeholder="Подробности задачи..."
        :height="120"
        :min-height="100"
        :max-height="300"
        error-message=""
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiButton
        :disabled="false"
        :full-width="true"
        style="margin-bottom: 15px;"
        @click="handleClick"
      >
        Войти
      </UiButton>
      
      <UiInput
        v-model="testValue"
        title="Email"
        input-type="email"
        placeholder="example@mail.ru"
        error-message=""
        label-position="left"
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiInput
        v-model="testValue"
        title="Email"
        input-type="email"
        placeholder="example@mail.ru"
        error-message=""
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiInput
        v-model="testValue"
        title="Email"
        input-type="email"
        placeholder="example@mail.ru"
        error-message="dfdsfsdf ffsffd"
        label-position="left"
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiInput
        v-model="testValue"
        title="Email"
        input-type="email"
        placeholder="example@mail.ru"
        error-message="dfdsfd dffssf dfsffs ffsdfd"
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiPassword
        v-model="testValue"
        title="Пароль"
        placeholder="*********"
        error-message=""
        label-position="left"
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiPassword
        v-model="testValue"
        title="Пароль"
        placeholder="*********"
        error-message=""
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiPassword
        v-model="testValue"
        title="Пароль"
        placeholder="*********"
        error-message="dfsdfdsf sdfsdfssdf"
        label-position="left"
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <UiPassword
        v-model="testValue"
        title="Пароль"
        placeholder="*********"
        error-message="dfsdfsdf fsdfsdfs dsfsdfsfd"
        :label-width="80"
        @blur="handleBlur"
        @change="handleChange"
      />

      <p>{{ testValue }}</p>

      

    </div>
  </div>
</template>

<script setup lang="ts">
import UiInput from '~/components/atoms/UiInput.vue';
import UiPassword from '~/components/atoms/UiPassword.vue';

const testValue = ref('');
const handleBlur = () => {
  console.log('blur');
};
const handleChange = (value: string) => {
  console.log('change', value);
};
const handleClick = () => {
  console.log('click');
};

</script>

<style scoped lang="scss">
@use '~/assets/css/theme.scss' as *;

.my-header {
  text-align: center;
}

.first {
  color: $color-primary;
  text-align: center;
}

.ui-input {
  text-align: center;
  color: black;
}
</style>