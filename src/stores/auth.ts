import { usersApi } from '@/api/users'
import { AUTH_USER_STORAGE_KEY } from '@/constants'
import { ApiErrors } from '@/constants/errors'
import type { LoginFormValue } from '@/types/login'
import type { User } from '@/types/user'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref<boolean>(false)
  const user = ref<User | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<unknown | null>(null)

  const router = useRouter()
  const toast = useToast()

  async function login(data: LoginFormValue) {
    loading.value = true
    error.value = null

    try {
      const { data: usersData, error: fetchError } = await usersApi.getList()

      if (fetchError.value || !usersData.value) {
        throw new Error(ApiErrors.LOGIN_ERROR)
      }

      const foundUser = usersData.value.find((user: User) => {
        const matchName = data.userName === user.username
        const matchPhone = data.phoneNumber === user.phone

        return matchName && matchPhone
      })

      if (foundUser) {
        isAuthenticated.value = true
        user.value = foundUser
        localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(foundUser))

        await router.push({ name: 'list' })
      } else {
        throw new Error(ApiErrors.LOGIN_ERROR)
      }
    } catch (err: any) {
      isAuthenticated.value = false
      user.value = null
      error.value = err.message || ApiErrors.LOGIN_ERROR
      toast.error(error.value)
    } finally {
      loading.value = false
    }
  }

  function logout() {
    localStorage.removeItem(AUTH_USER_STORAGE_KEY)
    clearStore()
    router.replace({ name: 'login' })
  }

  function checkAuthOnInit() {
    const existedUser = localStorage.getItem(AUTH_USER_STORAGE_KEY)

    if (!existedUser) {
      return
    }

    try {
      user.value = JSON.parse(existedUser)
      isAuthenticated.value = true
    } catch (e) {
      console.error(e)
    }
  }

  function clearStore() {
    user.value = null
    isAuthenticated.value = false
    loading.value = false
    error.value = null
  }

  return {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    logout,
    checkAuthOnInit,
  }
})
