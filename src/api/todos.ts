import { API_URL } from '@/constants'
import type { CreateTodoRequest, Todo, TodosListParams, UpdateTodoRequest } from '@/types/todo'
import { buildQuery } from '@/utils/buildQuery'
import { useFetch } from '@vueuse/core'

const TODOS_API = `${API_URL}/todos`

const create = (body: CreateTodoRequest) => useFetch<Todo>(TODOS_API).post(body).json()

const getList = (query: TodosListParams) => {
  return useFetch<Todo[]>(`${TODOS_API}${buildQuery<TodosListParams>(query)}`, {
    refetch: true,
  }).json()
}

const update = (requestData: UpdateTodoRequest) => {
  const { id, ...rest } = requestData

  return useFetch<Todo>(`${TODOS_API}/${id}`).patch(rest).json()
}
export const todosApi = { getList, create, update }
