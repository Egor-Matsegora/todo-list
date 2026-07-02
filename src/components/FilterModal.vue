<script setup lang="ts">
import type { SelectOption } from './Select.vue'

import Modal from './Modal.vue'
import Input from './Input.vue'
import Select from './Select.vue'
import Button from './Button.vue'

import { TodoStatus, useFilterForm, type FilterFormValues } from '@/composables/useFilterForm.ts'
import { watchDebounced } from '@vueuse/core'
import { useFilterQuery } from '@/composables/useFilterQuery.ts'

export interface FilterModalProps {
  isOpen: boolean
  loading?: boolean
  userOptions: SelectOption[]
}

export interface FilterModalEmits {
  filter: [FilterFormValues]
  close: []
}

const props = defineProps<FilterModalProps>()
const emit = defineEmits<FilterModalEmits>()

const statusOptions: SelectOption[] = [
  {
    label: 'All',
    value: TodoStatus.ALL,
  },
  {
    label: 'Completed',
    value: TodoStatus.COMPLETED,
  },
  {
    label: 'Uncompleted',
    value: TodoStatus.UNCOMPLETED,
  },
  {
    label: 'Favorites',
    value: TodoStatus.FAVORITE,
  },
]

const { filters } = useFilterQuery()
const { userIds, status, title, submitForm, clearForm } = useFilterForm((values) => {
  emit('filter', values)
}, filters.value)

const handleSubmitForm = (closeModal = false) => {
  submitForm()

  if (closeModal) emit('close')
}
const handleClearForm = () => {
  clearForm()
  handleSubmitForm(true)
}

watchDebounced(title, () => handleSubmitForm(), { debounce: 300 })
</script>

<template>
  <Modal
    title="Filters"
    :is-open="isOpen"
    @close="emit('close')"
  >
    <form
      class="FilterModal"
      @submit.prevent="handleSubmitForm(true)"
    >
      <div class="FilterModal__Inputs">
        <Select
          v-model="status"
          name="status"
          placeholder="Status"
          full-width
          :options="statusOptions"
        />

        <Select
          v-model="userIds"
          name="userIds"
          multiple
          full-width
          show-select-all
          select-all-label="All users"
          placeholder="Select Users"
          :options="userOptions"
        />

        <Input
          v-model="title"
          name="title"
          full-width
          placeholder="Title"
        />
      </div>

      <div class="FilterModal__Actions">
        <Button
          type="submit"
          text="Filter"
          :loading="loading"
          full-width
        />

        <Button
          type="button"
          text="Reset"
          theme="destructive"
          full-width
          @click="handleClearForm"
        />
      </div>
    </form>
  </Modal>
</template>

<style lang="scss" scoped>
.FilterModal {
  display: flex;
  flex-direction: column;

  &__Inputs {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 25px;
  }

  &__Actions {
    display: flex;
    gap: 12px;
  }
}
</style>
