<script lang="ts" setup>
import type { User } from '@/types/user'
import Button from './Button.vue'
import { ref } from 'vue'
import UserPopup from './UserPopup.vue'

export interface HeaderProps {
  user: User | null
  isAuthenticated: boolean
}

const props = defineProps<HeaderProps>()

const emits = defineEmits(['logout'])
</script>

<template>
  <div class="Header">
    <UserPopup
      v-if="isAuthenticated && user"
      :user="props.user!"
      @logout="emits('logout')"
    />
  </div>
</template>

<style lang="scss" scoped>
.Header {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  min-height: 60px;
  padding: 0 20px;
  background-color: var(--color-bg-dark);
}
</style>
