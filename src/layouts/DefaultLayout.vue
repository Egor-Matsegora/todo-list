<script lang="ts" setup>
import Footer from '@/components/Footer.vue'
import Header from '@/components/Header.vue'
</script>

<template>
  <main class="DefaultLayout">
    <header class="DefaultLayout__Header">
      <Header />
    </header>
    <section class="DefaultLayout__Content">
      <slot />
    </section>
    <footer class="DefaulttLayout__Footer">
      <Footer />
    </footer>
  </main>
</template>

<style lang="scss" scoped>
.DefaultLayout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: var(--color-brand-primary);

  &__Content {
    flex-grow: 1;
  }
}
</style>
