<script setup lang="ts">
export interface CardProps {
  title: string
}

const props = defineProps<CardProps>()
</script>

<template>
  <div class="Card">
    <div class="Card__Header">
      {{ props.title }}
    </div>
    <div class="Card__Content">
      <slot />
    </div>
  </div>
</template>

<style lang="scss">
.Card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-subtle);
  border-radius: var(--radius-md);
  overflow: hidden;

  &__fixedWidth {
    width: 447px;
  }

  &__Header {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 51px;
    padding: 15px;
    background-color: var(--color-bg-muted);
  }

  &__Content {
    flex-grow: 1;
    padding: 15px 25px 30px;
    overflow: auto;
  }
}
</style>
