<template>
  <div class="home">
    <!-- رأس الصفحة -->
    <div class="page-header">
      <h1>📋 قائمة المهام</h1>
      <p>إدارة مهامك اليومية بسهولة</p>
    </div>

    <!-- إحصائيات سريعة -->
    <div class="quick-stats">
      <div class="stat-card">
        <div class="stat-number">{{ taskStore.totalTasks }}</div>
        <div class="stat-label">إجمالي المهام</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ taskStore.pendingCount }}</div>
        <div class="stat-label">مهام معلقة</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ taskStore.completedCount }}</div>
        <div class="stat-label">مهام مكتملة</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ taskStore.completionPercentage }}%</div>
        <div class="stat-label">نسبة الإنجاز</div>
      </div>
    </div>

    <!-- أزرار التحكم -->
    <div class="controls">
      <router-link to="/add-task" class="btn btn-primary">
        ➕ إضافة مهمة جديدة
      </router-link>
      <button 
        @click="clearCompleted" 
        class="btn btn-secondary"
        :disabled="taskStore.completedCount === 0"
      >
        🗑️ مسح المهام المكتملة
      </button>
    </div>

    <!-- قائمة المهام -->
    <div class="tasks-container">
      <div v-if="taskStore.totalTasks === 0" class="empty-state">
        <div class="empty-icon">📝</div>
        <h3>لا توجد مهام حتى الآن</h3>
        <p>ابدأ بإضافة مهمتك الأولى!</p>
        <router-link to="/add-task" class="btn btn-primary">إضافة مهمة</router-link>
      </div>

      <div v-else class="tasks-list">
        <!-- المهام المعلقة -->
        <div v-if="taskStore.pendingTasks.length > 0" class="task-section">
          <h3 class="section-title">📌 المهام المعلقة ({{ taskStore.pendingCount }})</h3>
          <div class="task-grid">
            <div 
              v-for="task in taskStore.pendingTasks" 
              :key="task.id" 
              class="task-card pending"
            >
              <div class="task-header">
                <h4 class="task-title">{{ task.title }}</h4>
                <span class="priority-badge" :class="getPriorityClass(task.priority)">
                  {{ task.priority }}
                </span>
              </div>
              <p class="task-description">{{ task.description }}</p>
              <div class="task-meta">
                <span class="task-date">{{ formatDate(task.createdAt) }}</span>
              </div>
              <div class="task-actions">
                <button @click="toggleTask(task.id)" class="btn btn-success btn-sm">
                  ✅ إكمال
                </button>
                <button @click="deleteTask(task.id)" class="btn btn-danger btn-sm">
                  🗑️ حذف
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- المهام المكتملة -->
        <div v-if="taskStore.completedTasks.length > 0" class="task-section">
          <h3 class="section-title">✅ المهام المكتملة ({{ taskStore.completedCount }})</h3>
          <div class="task-grid">
            <div 
              v-for="task in taskStore.completedTasks" 
              :key="task.id" 
              class="task-card completed"
            >
              <div class="task-header">
                <h4 class="task-title">{{ task.title }}</h4>
                <span class="priority-badge" :class="getPriorityClass(task.priority)">
                  {{ task.priority }}
                </span>
              </div>
              <p class="task-description">{{ task.description }}</p>
              <div class="task-meta">
                <span class="task-date">{{ formatDate(task.createdAt) }}</span>
              </div>
              <div class="task-actions">
                <button @click="toggleTask(task.id)" class="btn btn-warning btn-sm">
                  ↩️ إلغاء الإكمال
                </button>
                <button @click="deleteTask(task.id)" class="btn btn-danger btn-sm">
                  🗑️ حذف
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useTaskStore } from '../stores/taskStore'

export default {
  name: 'Home',
  setup() {
    const taskStore = useTaskStore()
    
    // تحميل البيانات من التخزين المحلي عند تحميل الصفحة
    taskStore.loadFromLocalStorage()
    
    return {
      taskStore
    }
  },
  methods: {
    // تبديل حالة المهمة
    toggleTask(taskId) {
      this.taskStore.toggleTaskCompletion(taskId)
    },
    
    // حذف مهمة
    deleteTask(taskId) {
      if (confirm('هل أنت متأكد من حذف هذه المهمة؟')) {
        this.taskStore.deleteTask(taskId)
      }
    },
    
    // مسح المهام المكتملة
    clearCompleted() {
      if (confirm('هل أنت متأكد من حذف جميع المهام المكتملة؟')) {
        this.taskStore.clearCompletedTasks()
      }
    },
    
    // تنسيق التاريخ
    formatDate(date) {
      return new Date(date).toLocaleDateString('ar-SA', {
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
.home {
  max-width: 1200px;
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

.quick-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

.controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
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

.btn-success {
  background: #4CAF50;
  color: white;
}

.btn-warning {
  background: #ff9800;
  color: white;
}

.btn-danger {
  background: #f44336;
  color: white;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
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

.tasks-container {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.empty-state {
  text-align: center;
  color: white;
  padding: 3rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  margin-bottom: 0.5rem;
}

.empty-state p {
  margin-bottom: 2rem;
  opacity: 0.8;
}

.task-section {
  margin-bottom: 2rem;
}

.section-title {
  color: white;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}

.task-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  padding: 1.5rem;
  border-left: 4px solid #2196F3;
  transition: all 0.3s ease;
}

.task-card.completed {
  opacity: 0.7;
  border-left-color: #4CAF50;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}

.task-title {
  margin: 0;
  color: #333;
  font-size: 1.1rem;
}

.task-card.completed .task-title {
  text-decoration: line-through;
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

.task-description {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.task-meta {
  margin-bottom: 1rem;
}

.task-date {
  color: #999;
  font-size: 0.9rem;
}

.task-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
