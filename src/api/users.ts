import { API_URL } from '@/constants'
import type { User } from '@/types/user'
import { useFetch } from '@vueuse/core'

const getList = () => useFetch<User[]>(`${API_URL}/users`).json()

export const usersApi = { getList }
