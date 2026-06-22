<template>
  <div class="ui-component">
    <label v-if="title" :for="inputId" class="ui-component__label">
      {{ title }}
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

    <p v-if="hasError">
      {{ errorMessage }}
    </p>

  </div>
</template>

<script setup lang="ts">
const inputId = useId();

interface Props {
  modelValue: string | number;
  inputType?: string;
  title: string;
  placeholder: string;
  disabled?: boolean;
  errorMessage?: string;
}
const props = withDefaults(defineProps<Props>(), {
  inputType: 'text',
  disabled: false,
  errorMessage: '',
});

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'blur'): void;
  (e: 'change', value: string): void;
}
const emit = defineEmits<Emits>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

const handleBlur = () => {
  emit('blur');
};

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('change', target.value);
};

const hasError = computed(() => !!props.errorMessage);

</script>

<style scoped lang="scss">
.ui-component {
  
}
</style>