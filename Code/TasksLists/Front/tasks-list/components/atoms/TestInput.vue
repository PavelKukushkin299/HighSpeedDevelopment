<template>
  <div class="ui-component">
    <label v-if="label" :for="inputId" class="ui-component__label">
      {{ label }}
    </label>

    <input
      :id="inputId"
      v-bind:type="inputType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[
        'ui-component__field',
        { 'ui-component_field--error': hasError },
      ]"
      @input="handleInput"
      @blur="handleBlur"
      @change="handleChange"
    />
  </div>

  <p v-if="message" class="ui-component--message">
    {{ message }}
  </p>

  <p v-if="message" class="ui-component--message">
    {{ message }}
  </p>
</template>

<script setup lang="ts">
interface MyType {
  value1: string | number;
  value2?: string;
  value3?: boolean;
  myFunction: (param: string) => void;
}

const myVar: MyType = {
  value1: 1,
  value2: 'value2',
  value3: true,
  myFunction: (param) => console.log(param),
};

const myHandler = (param: MyType) => {
  console.log(param.value1);
  console.log(param.value2);
  console.log(param.value3);
  param.myFunction('myHandler');
};
</script>

<style scoped lang="scss">
.ui-component {
}
</style>
