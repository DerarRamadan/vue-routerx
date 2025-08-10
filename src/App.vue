<template>
  <div id="app">
    <!-- شريط التنقل الرئيسي -->
    <nav class="navbar">
      <div class="nav-container">
        <h1 class="nav-title">📝 مدير المهام</h1>
        <ul class="nav-menu">
          <li class="nav-item">
            <router-link to="/" class="nav-link">الرئيسية</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/add-task" class="nav-link">إضافة مهمة</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/statistics" class="nav-link">الإحصائيات</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="nav-link">حول التطبيق</router-link>
          </li>
        </ul>
      </div>
    </nav>

    <!-- منطقة عرض المحتوى -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- تذييل الصفحة -->
    <footer class="footer">
      <p>مشروع تعليمي لـ Vue.js - الراوتينج وإدارة الحالة</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
/* الأنماط العامة */
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* شريط التنقل */
.navbar {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem 0;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-title {
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}

/* المحتوى الرئيسي */
.main-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  width: 100%;
}

/* التذييل */
.footer {
  background: rgba(0, 0, 0, 0.2);
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}

/* تأثيرات الانتقال بين الصفحات */
.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
