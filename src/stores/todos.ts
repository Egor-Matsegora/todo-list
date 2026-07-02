import { todosApi } from '@/api/todos'
import { ApiErrors } from '@/constants/errors'
import type { CreateTodoRequest, Todo, TodosListParams, UpdateTodoRequest } from '@/types/todo'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useToast } from 'vue-toastification'

export const useTodosStore = defineStore('todos', () => {
  const list = ref<Todo[]>([])
  const filteredList = ref<Todo[]>([])
  const loading = ref<boolean>(false)
  const createLoading = ref<boolean>(false)
  const updatingItem = ref<number | null>(null)
  const error = ref<string | null>(null)

  const userIds = computed<number[]>(() => {
    return [...new Set(list.value.map((todo) => todo.userId))]
  })

  const toast = useToast()

  async function getList(params: TodosListParams) {
    loading.value = true
    error.value = null

    try {
      const { data, error } = await todosApi.getList(params)

      if (error.value) {
        throw new Error(ApiErrors.DEFAULT_ERROR)
      }

      list.value = data.value
    } catch (e: any) {
      error.value = e.message || ApiErrors.DEFAULT_ERROR

      toast.error(error.value)
    } finally {
      loading.value = false
    }
  }

  async function create(requestData: CreateTodoRequest) {
    createLoading.value = true
    error.value = null

    try {
      const { data, error } = await todosApi.create(requestData)

      if (error.value) {
        throw new Error(ApiErrors.DEFAULT_ERROR)
      }

      list.value = [data.value, ...list.value]

      return data.value
    } catch (e: any) {
      error.value = e.message || ApiErrors.DEFAULT_ERROR

      toast.error(error.value)
      return null
    } finally {
      createLoading.value = false
    }
  }

  async function update(requestData: UpdateTodoRequest) {
    updatingItem.value = requestData.id
    error.value = null

    try {
      const { error } = await todosApi.update(requestData)

      if (error.value) {
        throw new Error(ApiErrors.DEFAULT_ERROR)
      }

      list.value = list.value.map((item) =>
        item.id === requestData.id ? { ...item, completed: !requestData.completed } : item,
      )
    } catch (e: any) {
      error.value = e.message || ApiErrors.DEFAULT_ERROR

      toast.error(error.value)
    } finally {
      updatingItem.value = null
    }
  }

  function clearState() {
    list.value = []
    loading.value = false
    createLoading.value = false
    updatingItem.value = null
    error.value = null
  }

  return {
    list,
    filteredList,
    loading,
    createLoading,
    updatingItem,
    error,
    userIds,
    getList,
    create,
    update,
    clearState,
  }
})
