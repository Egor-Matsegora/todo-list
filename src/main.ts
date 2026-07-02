import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import Toast from 'vue-toastification'

import 'vue-toastification/dist/index.css'
import './assets/styles/main.scss'
import { useAuthStore } from './stores/auth.ts'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Toast)

useAuthStore().checkAuthOnInit()

app.mount('#app')
