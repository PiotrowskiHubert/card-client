import { createApp } from 'vue'
import ui from "@nuxt/ui/vue-plugin"
import { createPinia } from 'pinia'

import App from '@/App.vue'
import router from '@/router'

import "@/assets/tailwindcss.css"
import "@/assets/main.scss"

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ui)

app.mount('#app')
