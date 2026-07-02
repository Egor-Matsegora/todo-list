<script setup lang="ts">
import { useModel } from 'vue'

export interface InputProps {
  modelValue: string
  name: string
  error?: string
  placeholder?: string
  fullWidth?: boolean
}

const props = defineProps<InputProps>()
const emit = defineEmits(['update:modelValue'])
const model = useModel(props, 'modelValue')
</script>

<template>
  <div class="Input">
    <input
      class="Input__Field"
      :class="{ 'Input__Field--fullWidth': props.fullWidth, 'Input__Field--error': props.error }"
      v-model="model"
      :name="name"
      :placeholder="placeholder"
    />
    <span
      v-if="error"
      class="Input__Error"
      >{{ error }}</span
    >
  </div>
</template>

<style lang="scss">
.Input {
  &__Field {
    display: inline-block;
    padding: 10px;
    border-radius: var(--radius-md);
    font-size: var(--font-size-md);
    line-height: var(--line-height-md);
    color: var(--color-text-main);
    background-color: var(--color-bg-surface);
    border: none;

    &::placeholder {
      color: var(--color-text-main);
    }

    &--fullWidth {
      display: block;
      width: 100%;
    }

    &--error {
      border-color: var(--color-text-error);
      box-shadow: 0 0 0 3px rgba(from var(--color-text-error) r g b / 0.2);
    }
  }

  &__Error {
    display: inline-block;
    margin-top: 5px;
    font-size: var(--font-size-sm);
    color: var(--color-text-error);
  }
}
</style>
