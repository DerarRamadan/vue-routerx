import { createRouter, createWebHistory } from 'vue-router'

// استيراد المكونات (الصفحات)
import Home from '../views/Home.vue'
import AddTask from '../views/AddTask.vue'
import Statistics from '../views/Statistics.vue'
import About from '../views/About.vue'

// تعريف المسارات (Routes)
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'الصفحة الرئيسية'
    }
  },
  {
    path: '/add-task',
    name: 'AddTask',
    component: AddTask,
    meta: {
      title: 'إضافة مهمة جديدة'
    }
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: Statistics,
    meta: {
      title: 'إحصائيات المهام'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      title: 'حول التطبيق'
    }
  },
  // مسار للصفحات غير الموجودة
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

// إنشاء الراوتر
const router = createRouter({
  history: createWebHistory(),
  routes,
  // إضافة تأثير التمرير السلس
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// إضافة حارس التنقل لتحديث عنوان الصفحة
router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title} - مدير المهام`
  next()
})

export default router
