<script setup lang="ts">
interface SpinnerProps {
  /** diameter in pixels */
  diameter?: number
  theme?: 'default' | 'light' | 'dark'
}

withDefaults(defineProps<SpinnerProps>(), {
  diameter: 40,
  theme: 'default',
})
</script>

<template>
  <div
    class="Spinner"
    :class="`Spinner--${theme}`"
    :style="{ width: diameter + 'px', height: diameter + 'px' }"
  ></div>
</template>

<style lang="scss" scoped>
.Spinner {
  display: inline-block;
  border-style: solid;
  border-width: 0.1em;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  // Default
  &--default {
    border-color: var(--color-brand-accent);
    border-top-color: transparent;
  }

  // Light
  &--light {
    border-color: var(--color-bg-surface);
    border-top-color: transparent;
  }

  // Dark
  &--dark {
    border-color: var(--color-text-main);
    border-top-color: transparent;
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
