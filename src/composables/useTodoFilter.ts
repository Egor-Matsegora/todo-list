import { computed, watch, type Ref } from 'vue'

import { TodoStatus } from '@/composables/useFilterForm'
import type { FilterFormValues } from '@/composables/useFilterForm'
import type { Todo, TodosListParams } from '@/types/todo'

interface UseTodoFilterOptions {
  list: Ref<Todo[]>
  filters: Ref<FilterFormValues>
  getList: (params: TodosListParams) => Promise<void> | void
  isInFavorite: (id: number) => boolean
}

export function useTodoFilter({ list, filters, getList, isInFavorite }: UseTodoFilterOptions) {
  const serverParams = computed<TodosListParams>(() => {
    const params: TodosListParams = {}

    if (filters.value['userId[]'].length) {
      params['userId[]'] = filters.value['userId[]']
    }

    if (filters.value.status === TodoStatus.COMPLETED) {
      params.completed = true
    } else if (filters.value.status === TodoStatus.UNCOMPLETED) {
      params.completed = false
    }

    return params
  })

  const filteredList = computed<Todo[]>(() => {
    let result = list.value

    if (filters.value.title) {
      const search = filters.value.title.trim().toLowerCase()
      result = result.filter((item) => item.title.toLowerCase().includes(search))
    }

    if (filters.value.status === TodoStatus.FAVORITE) {
      result = result.filter((item) => isInFavorite(item.id))
    }

    return result
  })

  watch(serverParams, (params) => getList(params), { immediate: true, deep: true })

  return {
    filteredList,
  }
}
