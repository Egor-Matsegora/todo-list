<script setup lang="ts">
import Spinner from './Spinner.vue'

export interface ButtonProps {
  text: string
  loading?: boolean
  fullWidth?: boolean
  type?: 'button' | 'submit' | 'reset'
  theme?: 'primary' | 'destructive'
}

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'button',
  theme: 'primary',
})
</script>

<template>
  <button
    class="Button"
    :class="[
      'Button--' + props.theme,
      { 'Button--fullWidth': props.fullWidth, 'Button--loading': props.loading },
    ]"
    :type="props.type"
  >
    <Spinner
      v-if="props.loading"
      :diameter="17"
      theme="light"
    />
    <span
      v-else
      class="Button__Text"
    >
      {{ props.text }}
    </span>
  </button>
</template>

<style lang="scss">
.Button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 41px;
  max-width: 100%;
  padding: 0 15px;
  font-weight: var(--font-weight-bold);
  overflow: hidden;
  text-overflow: ellipsis;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;

  &--primary {
    background-color: var(--color-brand-accent);
    color: var(--color-text-on-accent);
  }

  &--destructive {
    background-color: var(--color-brand-destructive);
    color: var(--color-text-on-accent);
  }

  &--loading {
    pointer-events: none;
  }

  &:disabled,
  &--loading {
    opacity: 0.7;
    cursor: default;
  }

  &--fullWidth {
    display: flex;
    width: 100%;
  }
}
</style>
