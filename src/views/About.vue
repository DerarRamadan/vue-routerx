<template>
  <div class="about">
    <!-- رأس الصفحة -->
    <div class="page-header">
      <h1>ℹ️ حول التطبيق</h1>
      <p>مشروع تعليمي لتعلم Vue.js والراوتينج وإدارة الحالة</p>
    </div>

    <!-- معلومات المشروع -->
    <div class="project-info">
      <div class="info-card">
        <div class="card-icon">🎯</div>
        <div class="card-content">
          <h3>الهدف من المشروع</h3>
          <p>
            هذا المشروع تعليمي مصمم لتوضيح المفاهيم الأساسية في Vue.js، 
            خاصة الراوتينج باستخدام Vue Router وإدارة الحالة باستخدام Pinia.
          </p>
        </div>
      </div>

      <div class="info-card">
        <div class="card-icon">🛠️</div>
        <div class="card-content">
          <h3>التقنيات المستخدمة</h3>
          <ul class="tech-list">
            <li><span class="tech-name">Vue.js 3</span> - إطار العمل الرئيسي</li>
            <li><span class="tech-name">Vue Router</span> - للتنقل بين الصفحات</li>
            <li><span class="tech-name">Pinia</span> - لإدارة حالة التطبيق</li>
            <li><span class="tech-name">Vite</span> - أداة البناء والتطوير</li>
            <li><span class="tech-name">CSS3</span> - للتصميم والتنسيق</li>
          </ul>
        </div>
      </div>

      <div class="info-card">
        <div class="card-icon">📚</div>
        <div class="card-content">
          <h3>المفاهيم المطبقة</h3>
          <div class="concepts-grid">
            <div class="concept-item">
              <h4>🔀 Vue Router</h4>
              <p>التنقل بين الصفحات، المسارات، والحراس</p>
            </div>
            <div class="concept-item">
              <h4>🗃️ State Management</h4>
              <p>إدارة الحالة المركزية باستخدام Pinia</p>
            </div>
            <div class="concept-item">
              <h4>🎨 Component Design</h4>
              <p>تصميم المكونات القابلة لإعادة الاستخدام</p>
            </div>
            <div class="concept-item">
              <h4>💾 Local Storage</h4>
              <p>حفظ البيانات محلياً في المتصفح</p>
            </div>
          </div>
        </div>
      </div>

      <div class="info-card">
        <div class="card-icon">🌟</div>
        <div class="card-content">
          <h3>الميزات الرئيسية</h3>
          <div class="features-list">
            <div class="feature-item">
              <span class="feature-icon">✅</span>
              <span>إضافة وإدارة المهام</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📊</span>
              <span>عرض الإحصائيات التفصيلية</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🎯</span>
              <span>تصنيف المهام حسب الأولوية</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">💾</span>
              <span>حفظ البيانات تلقائياً</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📱</span>
              <span>تصميم متجاوب لجميع الأجهزة</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🌙</span>
              <span>واجهة مستخدم جميلة وحديثة</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- معلومات الكود -->
    <div class="code-info">
      <h3>📁 هيكل المشروع</h3>
      <div class="file-structure">
        <div class="folder">
          <span class="folder-icon">📁</span>
          <span class="folder-name">src/</span>
          <div class="folder-content">
            <div class="file">
              <span class="file-icon">📄</span>
              <span class="file-name">main.js</span>
              <span class="file-desc">- نقطة دخول التطبيق</span>
            </div>
            <div class="file">
              <span class="file-icon">🎨</span>
              <span class="file-name">App.vue</span>
              <span class="file-desc">- المكون الرئيسي</span>
            </div>
            <div class="folder">
              <span class="folder-icon">📁</span>
              <span class="folder-name">router/</span>
              <div class="folder-content">
                <div class="file">
                  <span class="file-icon">🔀</span>
                  <span class="file-name">index.js</span>
                  <span class="file-desc">- إعدادات الراوتر</span>
                </div>
              </div>
            </div>
            <div class="folder">
              <span class="folder-icon">📁</span>
              <span class="folder-name">stores/</span>
              <div class="folder-content">
                <div class="file">
                  <span class="file-icon">🗃️</span>
                  <span class="file-name">taskStore.js</span>
                  <span class="file-desc">- مخزن المهام</span>
                </div>
              </div>
            </div>
            <div class="folder">
              <span class="folder-icon">📁</span>
              <span class="folder-name">views/</span>
              <div class="folder-content">
                <div class="file">
                  <span class="file-icon">🏠</span>
                  <span class="file-name">Home.vue</span>
                  <span class="file-desc">- الصفحة الرئيسية</span>
                </div>
                <div class="file">
                  <span class="file-icon">➕</span>
                  <span class="file-name">AddTask.vue</span>
                  <span class="file-desc">- صفحة إضافة المهام</span>
                </div>
                <div class="file">
                  <span class="file-icon">📊</span>
                  <span class="file-name">Statistics.vue</span>
                  <span class="file-desc">- صفحة الإحصائيات</span>
                </div>
                <div class="file">
                  <span class="file-icon">ℹ️</span>
                  <span class="file-name">About.vue</span>
                  <span class="file-desc">- هذه الصفحة</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- معلومات التطوير -->
    <div class="dev-info">
      <h3>👨‍💻 معلومات التطوير</h3>
      <div class="dev-stats">
        <div class="dev-stat">
          <span class="stat-label">إصدار Vue:</span>
          <span class="stat-value">3.3.4</span>
        </div>
        <div class="dev-stat">
          <span class="stat-label">إصدار Vue Router:</span>
          <span class="stat-value">4.2.4</span>
        </div>
        <div class="dev-stat">
          <span class="stat-label">إصدار Pinia:</span>
          <span class="stat-value">2.1.6</span>
        </div>
        <div class="dev-stat">
          <span class="stat-label">أداة البناء:</span>
          <span class="stat-value">Vite 4.4.9</span>
        </div>
      </div>
    </div>

    <!-- أزرار التحكم -->
    <div class="action-buttons">
      <router-link to="/" class="btn btn-primary">
        🏠 العودة للرئيسية
      </router-link>
      <router-link to="/add-task" class="btn btn-secondary">
        ➕ إضافة مهمة
      </router-link>
      <router-link to="/statistics" class="btn btn-outline">
        📊 عرض الإحصائيات
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
  color: white;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.page-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.project-info {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
}

.info-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.card-icon {
  font-size: 3rem;
  flex-shrink: 0;
}

.card-content {
  flex: 1;
}

.card-content h3 {
  color: white;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.card-content p {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.tech-list {
  list-style: none;
  padding: 0;
}

.tech-list li {
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
}

.tech-list li:before {
  content: "▶";
  position: absolute;
  left: 0;
  color: #4CAF50;
}

.tech-name {
  font-weight: bold;
  color: #4CAF50;
}

.concepts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.concept-item {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1rem;
}

.concept-item h4 {
  color: white;
  margin-bottom: 0.5rem;
}

.concept-item p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin: 0;
}

.features-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 0.75rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: rgba(255, 255, 255, 0.9);
  padding: 0.5rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
}

.feature-icon {
  font-size: 1.2rem;
}

.code-info {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.code-info h3 {
  color: white;
  margin-bottom: 1.5rem;
  text-align: center;
}

.file-structure {
  font-family: 'Courier New', monospace;
  color: rgba(255, 255, 255, 0.9);
}

.folder, .file {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.folder-content {
  margin-left: 1.5rem;
  border-left: 2px solid rgba(255, 255, 255, 0.2);
  padding-left: 1rem;
  margin-top: 0.5rem;
}

.folder-name, .file-name {
  font-weight: bold;
  color: #4CAF50;
}

.file-desc {
  color: rgba(255, 255, 255, 0.7);
  font-style: italic;
}

.dev-info {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dev-info h3 {
  color: white;
  margin-bottom: 1.5rem;
  text-align: center;
}

.dev-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.dev-stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  border-radius: 8px;
}

.stat-label {
  color: rgba(255, 255, 255, 0.8);
}

.stat-value {
  color: #4CAF50;
  font-weight: bold;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-weight: 500;
}

.btn-primary {
  background: #4CAF50;
  color: white;
}

.btn-secondary {
  background: #ff9800;
  color: white;
}

.btn-outline {
  background: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.5);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .info-card {
    flex-direction: column;
    text-align: center;
  }
  
  .concepts-grid {
    grid-template-columns: 1fr;
  }
  
  .features-list {
    grid-template-columns: 1fr;
  }
  
  .dev-stats {
    grid-template-columns: 1fr;
  }
}
</style>
