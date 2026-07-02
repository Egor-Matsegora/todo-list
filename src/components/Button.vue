<script setup lang="ts">
import Spinner from './Spinner.vue'

export type ButtonThemes = 'primary' | 'destructive'

export interface ButtonProps {
  text: string
  loading?: boolean
  fullWidth?: boolean
  type?: 'button' | 'submit' | 'reset'
  theme?: ButtonThemes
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
      class="Button__Spiner"
      :class="{ hidden: !props.loading }"
      :diameter="17"
      theme="light"
    />
    <span
      class="Button__Text"
      :class="{ hidden: props.loading }"
    >
      {{ props.text }}
    </span>
  </button>
</template>

<style lang="scss">
.Button {
  position: relative;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 41px;
  padding: 0 15px;
  font-weight: var(--font-weight-bold);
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

  &__Text {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__Spiner {
    position: absolute;
    top: 50%;
    left: 50%;
    margin-top: -8px;
    margin-left: -8px;
  }
}

.hidden {
  visibility: hidden;
}
</style>
