<script setup lang="ts">
import Button from '@/components/Button.vue'
import Card from '@/components/Card.vue'
import Input from '@/components/Input.vue'
import { useLoginForm } from '@/composables/useLoginForm'
import { useAuthStore } from '@/stores/auth'
import type { LoginFormValue } from '@/types/login'
import { storeToRefs } from 'pinia'

const authStore = useAuthStore()
const { loading } = storeToRefs(authStore)
const { login } = authStore
const { userName, phoneNumber, isValid, errors, submitForm } = useLoginForm(
  (value: LoginFormValue) => {
    if (loading.value) {
      return
    }

    login(value)
  },
)
</script>

<template>
  <div class="Login">
    <Card
      class="Login__Card"
      title="Register"
    >
      <form
        class="Login__Form LoginForm"
        @submit.prevent="submitForm"
      >
        <p class="LoginForm__Title">Enter Username and Phone Number</p>
        <div class="LoginForm__Inputs">
          <Input
            v-model="userName"
            full-width
            name="userName"
            placeholder="Username"
            :error="errors.userName"
          />
          <Input
            v-model="phoneNumber"
            full-width
            name="phoneNumber"
            placeholder="Phone Number"
            :error="errors.phoneNumber"
          />
        </div>
        <Button
          type="submit"
          text="Register"
          :loading="loading"
          :disabled="!isValid"
          full-width
        />
      </form>
    </Card>
  </div>
</template>

<style scoped lang="scss">
.Login {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.LoginForm {
  display: flex;
  flex-direction: column;

  &__Title {
    margin-bottom: 14px;
  }

  &__Inputs {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 25px;
  }
}
</style>
