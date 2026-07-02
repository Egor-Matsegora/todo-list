<script setup lang="ts">
import type { CreateTodoRequest } from '@/types/todo.ts'
import Modal from './Modal.vue'
import { useCreateTodoForm } from '@/composables/useCreateTodoForm.ts'
import { effect } from 'vue'
import Input from './Input.vue'
import Button from './Button.vue'

export interface CreateTodoModalProps {
  isOpen: boolean
  loading: boolean
}

export interface CreateTodoModalEmits {
  create: [data: CreateTodoRequest]
  close: []
}

const props = defineProps<CreateTodoModalProps>()
const emit = defineEmits<CreateTodoModalEmits>()

const { userId, title, errors, isValid, submitForm } = useCreateTodoForm((value) =>
  emit('create', { ...value, userId: Number(value.userId) }),
)

effect(() => {
  if (props.isOpen) {
    return
  }

  userId.value = ''
  title.value = ''
})
</script>

<template>
  <Modal
    title="Create Todo"
    :is-open="props.isOpen"
    @close="emit('close')"
  >
    <form
      class="CreateTodoModal"
      @submit.prevent="submitForm"
    >
      <div class="CreateTodoModal__Inputs">
        <Input
          v-model="userId"
          full-width
          name="userId"
          placeholder="User ID"
          :error="errors.userId"
        />
        <Input
          v-model="title"
          full-width
          name="title"
          placeholder="Title"
          :error="errors.title"
        />
      </div>
      <Button
        type="submit"
        text="Create"
        :loading="props.loading"
        :disabled="!isValid"
        full-width
      />
    </form>
  </Modal>
</template>

<style lang="scss" scoped>
.CreateTodoModal {
  display: flex;
  flex-direction: column;

  &__Inputs {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 25px;
  }
}
</style>
