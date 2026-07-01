import { API_URL } from '@/constants'
import type { User } from '@/types/user'
import { useFetch } from '@vueuse/core'

export const getUsersApi = () => useFetch<User[]>(`${API_URL}/users`).json()
