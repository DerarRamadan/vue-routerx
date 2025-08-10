import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

// إنشاء التطبيق
const app = createApp(App)

// إضافة Pinia لإدارة الحالة
app.use(createPinia())

// إضافة Vue Router للراوتينج
app.use(router)

// تشغيل التطبيق
app.mount('#app')
