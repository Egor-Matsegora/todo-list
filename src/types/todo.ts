export interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

export interface CreateTodoRequest {
  title: string
  userId: number
  completed: boolean
}

export interface UpdateTodoRequest {
  id: number
  completed: boolean
}

export interface TodosListParams {
  completed?: boolean
  'userId[]'?: number[]
  title?: string
}
