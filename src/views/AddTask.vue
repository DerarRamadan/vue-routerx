<template>
  <div class="add-task">
    <!-- رأس الصفحة -->
    <div class="page-header">
      <h1>➕ إضافة مهمة جديدة</h1>
      <p>أضف مهمة جديدة إلى قائمتك</p>
    </div>

    <!-- نموذج إضافة المهمة -->
    <div class="form-container">
      <form @submit.prevent="submitTask" class="task-form">
        <!-- عنوان المهمة -->
        <div class="form-group">
          <label for="title" class="form-label">
            📝 عنوان المهمة *
          </label>
          <input
            id="title"
            v-model="form.title"
            type="text"
            class="form-input"
            placeholder="مثال: إنهاء تقرير المشروع"
            required
            maxlength="100"
          />
          <div class="char-counter">{{ form.title.length }}/100</div>
        </div>

        <!-- وصف المهمة -->
        <div class="form-group">
          <label for="description" class="form-label">
            📄 وصف المهمة
          </label>
          <textarea
            id="description"
            v-model="form.description"
            class="form-textarea"
            placeholder="اكتب وصفاً مفصلاً للمهمة..."
            rows="4"
            maxlength="500"
          ></textarea>
          <div class="char-counter">{{ form.description.length }}/500</div>
        </div>

        <!-- أولوية المهمة -->
        <div class="form-group">
          <label for="priority" class="form-label">
            ⚡ أولوية المهمة
          </label>
          <select id="priority" v-model="form.priority" class="form-select">
            <option value="منخفضة">🟢 منخفضة</option>
            <option value="متوسطة">🟡 متوسطة</option>
            <option value="عالية">🔴 عالية</option>
          </select>
        </div>

        <!-- معاينة المهمة -->
        <div class="task-preview">
          <h3>📋 معاينة المهمة</h3>
          <div class="preview-card">
            <div class="preview-header">
              <h4>{{ form.title || 'عنوان المهمة' }}</h4>
              <span class="priority-badge" :class="getPriorityClass(form.priority)">
                {{ form.priority }}
              </span>
            </div>
            <p class="preview-description">
              {{ form.description || 'وصف المهمة سيظهر هنا...' }}
            </p>
            <div class="preview-meta">
              <span>📅 {{ getCurrentDate() }}</span>
            </div>
          </div>
        </div>

        <!-- أزرار التحكم -->
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" :disabled="!isFormValid">
            ✅ إضافة المهمة
          </button>
          <button type="button" @click="resetForm" class="btn btn-secondary">
            🔄 إعادة تعيين
          </button>
          <router-link to="/" class="btn btn-outline">
            ↩️ العودة للقائمة
          </router-link>
        </div>
      </form>
    </div>

    <!-- رسالة النجاح -->
    <div v-if="showSuccess" class="success-message">
      <div class="success-content">
        <div class="success-icon">🎉</div>
        <h3>تم إضافة المهمة بنجاح!</h3>
        <p>{{ lastAddedTask?.title }}</p>
        <div class="success-actions">
          <router-link to="/" class="btn btn-primary">
            📋 عرض القائمة
          </router-link>
          <button @click="addAnother" class="btn btn-secondary">
            ➕ إضافة مهمة أخرى
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useTaskStore } from '../stores/taskStore'
import { useRouter } from 'vue-router'

export default {
  name: 'AddTask',
  setup() {
    const taskStore = useTaskStore()
    const router = useRouter()
    
    return {
      taskStore,
      router
    }
  },
  data() {
    return {
      form: {
        title: '',
        description: '',
        priority: 'متوسطة'
      },
      showSuccess: false,
      lastAddedTask: null
    }
  },
  computed: {
    // التحقق من صحة النموذج
    isFormValid() {
      return this.form.title.trim().length > 0
    }
  },
  methods: {
    // إرسال النموذج
    submitTask() {
      if (!this.isFormValid) return
      
      // إضافة المهمة إلى المخزن
      const newTask = this.taskStore.addTask({
        title: this.form.title.trim(),
        description: this.form.description.trim(),
        priority: this.form.priority
      })
      
      this.lastAddedTask = newTask
      this.showSuccess = true
      
      // إخفاء رسالة النجاح بعد 3 ثوانٍ
      setTimeout(() => {
        this.showSuccess = false
      }, 3000)
      
      // إعادة تعيين النموذج
      this.resetForm()
    },
    
    // إعادة تعيين النموذج
    resetForm() {
      this.form = {
        title: '',
        description: '',
        priority: 'متوسطة'
      }
    },
    
    // إضافة مهمة أخرى
    addAnother() {
      this.showSuccess = false
      this.resetForm()
    },
    
    // الحصول على التاريخ الحالي
    getCurrentDate() {
      return new Date().toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    
    // الحصول على فئة الأولوية
    getPriorityClass(priority) {
      return {
        'priority-high': priority === 'عالية',
        'priority-medium': priority === 'متوسطة',
        'priority-low': priority === 'منخفضة'
      }
    }
  }
}
</script>

<style scoped>
.add-task {
  max-width: 800px;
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

.form-container {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.task-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  color: white;
  font-weight: 500;
  font-size: 1.1rem;
}

.form-input,
.form-textarea,
.form-select {
  padding: 0.75rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.char-counter {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  text-align: left;
}

.task-preview {
  margin-top: 1rem;
}

.task-preview h3 {
  color: white;
  margin-bottom: 1rem;
}

.preview-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  padding: 1.5rem;
  border-left: 4px solid #2196F3;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}

.preview-header h4 {
  margin: 0;
  color: #333;
  font-size: 1.1rem;
}

.priority-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

.priority-high {
  background: #ffebee;
  color: #c62828;
}

.priority-medium {
  background: #fff3e0;
  color: #ef6c00;
}

.priority-low {
  background: #e8f5e8;
  color: #2e7d32;
}

.preview-description {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
  font-style: italic;
}

.preview-meta {
  color: #999;
  font-size: 0.9rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1rem;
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

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn:disabled:hover {
  transform: none;
  box-shadow: none;
}

.success-message {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.success-content {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  max-width: 400px;
  margin: 1rem;
}

.success-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.success-content h3 {
  color: #4CAF50;
  margin-bottom: 0.5rem;
}

.success-content p {
  color: #666;
  margin-bottom: 2rem;
}

.success-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
