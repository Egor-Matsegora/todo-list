import { useAuthStore } from '@/stores/auth'
import { createRouter, createWebHistory } from 'vue-router'

const authGuard = () => {
  const authStore = useAuthStore()

  return authStore.isAuthenticated ? true : { name: 'login' }
}

const guestGuard = () => {
  const authStore = useAuthStore()

  return authStore.isAuthenticated ? { name: 'list' } : true
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('@/views/Login.vue'),
      beforeEnter: guestGuard,
    },
    {
      path: '/list',
      name: 'list',
      component: () => import('@/views/List.vue'),
      beforeEnter: authGuard,
    },
  ],
})

export default router
