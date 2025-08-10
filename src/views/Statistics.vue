<template>
  <div class="statistics">
    <!-- رأس الصفحة -->
    <div class="page-header">
      <h1>📊 إحصائيات المهام</h1>
      <p>تحليل مفصل لأداء إنجاز المهام</p>
    </div>

    <!-- الإحصائيات الرئيسية -->
    <div class="main-stats">
      <div class="stat-card large">
        <div class="stat-icon">📋</div>
        <div class="stat-info">
          <div class="stat-number">{{ taskStore.totalTasks }}</div>
          <div class="stat-label">إجمالي المهام</div>
        </div>
      </div>

      <div class="stat-card large">
        <div class="stat-icon">⏳</div>
        <div class="stat-info">
          <div class="stat-number">{{ taskStore.pendingCount }}</div>
          <div class="stat-label">مهام معلقة</div>
        </div>
      </div>

      <div class="stat-card large">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <div class="stat-number">{{ taskStore.completedCount }}</div>
          <div class="stat-label">مهام مكتملة</div>
        </div>
      </div>

      <div class="stat-card large">
        <div class="stat-icon">🎯</div>
        <div class="stat-info">
          <div class="stat-number">{{ taskStore.completionPercentage }}%</div>
          <div class="stat-label">نسبة الإنجاز</div>
        </div>
      </div>
    </div>

    <!-- شريط التقدم -->
    <div class="progress-section">
      <h3>📈 تقدم الإنجاز</h3>
      <div class="progress-bar">
        <div 
          class="progress-fill" 
          :style="{ width: taskStore.completionPercentage + '%' }"
        ></div>
      </div>
      <div class="progress-text">
        {{ taskStore.completedCount }} من {{ taskStore.totalTasks }} مهام مكتملة
      </div>
    </div>

    <!-- إحصائيات الأولوية -->
    <div class="priority-stats">
      <h3>⚡ توزيع المهام حسب الأولوية</h3>
      <div class="priority-grid">
        <div class="priority-card high">
          <div class="priority-header">
            <span class="priority-icon">🔴</span>
            <span class="priority-name">أولوية عالية</span>
          </div>
          <div class="priority-count">{{ getPriorityCount('عالية') }}</div>
          <div class="priority-percentage">
            {{ getPriorityPercentage('عالية') }}%
          </div>
        </div>

        <div class="priority-card medium">
          <div class="priority-header">
            <span class="priority-icon">🟡</span>
            <span class="priority-name">أولوية متوسطة</span>
          </div>
          <div class="priority-count">{{ getPriorityCount('متوسطة') }}</div>
          <div class="priority-percentage">
            {{ getPriorityPercentage('متوسطة') }}%
          </div>
        </div>

        <div class="priority-card low">
          <div class="priority-header">
            <span class="priority-icon">🟢</span>
            <span class="priority-name">أولوية منخفضة</span>
          </div>
          <div class="priority-count">{{ getPriorityCount('منخفضة') }}</div>
          <div class="priority-percentage">
            {{ getPriorityPercentage('منخفضة') }}%
          </div>
        </div>
      </div>
    </div>

    <!-- إحصائيات مفصلة -->
    <div class="detailed-stats">
      <h3>📋 تفاصيل إضافية</h3>
      <div class="details-grid">
        <div class="detail-card">
          <div class="detail-icon">📅</div>
          <div class="detail-info">
            <div class="detail-label">أحدث مهمة</div>
            <div class="detail-value">{{ getLatestTaskDate() }}</div>
          </div>
        </div>

        <div class="detail-card">
          <div class="detail-icon">🏆</div>
          <div class="detail-info">
            <div class="detail-label">معدل الإنجاز</div>
            <div class="detail-value">{{ getCompletionRate() }}</div>
          </div>
        </div>

        <div class="detail-card">
          <div class="detail-icon">⭐</div>
          <div class="detail-info">
            <div class="detail-label">أكثر أولوية</div>
            <div class="detail-value">{{ getMostCommonPriority() }}</div>
          </div>
        </div>

        <div class="detail-card">
          <div class="detail-icon">📊</div>
          <div class="detail-info">
            <div class="detail-label">متوسط المهام</div>
            <div class="detail-value">{{ getAverageTasksPerDay() }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- رسالة عدم وجود بيانات -->
    <div v-if="taskStore.totalTasks === 0" class="no-data">
      <div class="no-data-icon">📊</div>
      <h3>لا توجد بيانات للعرض</h3>
      <p>ابدأ بإضافة بعض المهام لرؤية الإحصائيات</p>
      <router-link to="/add-task" class="btn btn-primary">
        ➕ إضافة مهمة
      </router-link>
    </div>

    <!-- أزرار التحكم -->
    <div class="action-buttons">
      <router-link to="/" class="btn btn-primary">
        📋 عرض المهام
      </router-link>
      <router-link to="/add-task" class="btn btn-secondary">
        ➕ إضافة مهمة
      </router-link>
      <button @click="refreshStats" class="btn btn-outline">
        🔄 تحديث الإحصائيات
      </button>
    </div>
  </div>
</template>

<script>
import { useTaskStore } from '../stores/taskStore'

export default {
  name: 'Statistics',
  setup() {
    const taskStore = useTaskStore()
    
    // تحميل البيانات من التخزين المحلي
    taskStore.loadFromLocalStorage()
    
    return {
      taskStore
    }
  },
  methods: {
    // الحصول على عدد المهام حسب الأولوية
    getPriorityCount(priority) {
      return this.taskStore.tasks.filter(task => task.priority === priority).length
    },
    
    // الحصول على نسبة المهام حسب الأولوية
    getPriorityPercentage(priority) {
      if (this.taskStore.totalTasks === 0) return 0
      const count = this.getPriorityCount(priority)
      return Math.round((count / this.taskStore.totalTasks) * 100)
    },
    
    // الحصول على تاريخ أحدث مهمة
    getLatestTaskDate() {
      if (this.taskStore.totalTasks === 0) return 'لا توجد مهام'
      
      const latestTask = this.taskStore.tasks.reduce((latest, task) => {
        return new Date(task.createdAt) > new Date(latest.createdAt) ? task : latest
      })
      
      return new Date(latestTask.createdAt).toLocaleDateString('ar-SA', {
        month: 'short',
        day: 'numeric'
      })
    },
    
    // الحصول على معدل الإنجاز
    getCompletionRate() {
      if (this.taskStore.totalTasks === 0) return 'غير محدد'
      return this.taskStore.completionPercentage >= 80 ? 'ممتاز' :
             this.taskStore.completionPercentage >= 60 ? 'جيد' :
             this.taskStore.completionPercentage >= 40 ? 'متوسط' : 'يحتاج تحسين'
    },
    
    // الحصول على الأولوية الأكثر شيوعاً
    getMostCommonPriority() {
      if (this.taskStore.totalTasks === 0) return 'غير محدد'
      
      const priorities = ['عالية', 'متوسطة', 'منخفضة']
      let maxCount = 0
      let mostCommon = 'متوسطة'
      
      priorities.forEach(priority => {
        const count = this.getPriorityCount(priority)
        if (count > maxCount) {
          maxCount = count
          mostCommon = priority
        }
      })
      
      return mostCommon
    },
    
    // الحصول على متوسط المهام في اليوم
    getAverageTasksPerDay() {
      if (this.taskStore.totalTasks === 0) return '0'
      
      // حساب الأيام منذ أول مهمة
      const oldestTask = this.taskStore.tasks.reduce((oldest, task) => {
        return new Date(task.createdAt) < new Date(oldest.createdAt) ? task : oldest
      })
      
      const daysDiff = Math.ceil((new Date() - new Date(oldestTask.createdAt)) / (1000 * 60 * 60 * 24))
      const average = this.taskStore.totalTasks / Math.max(daysDiff, 1)
      
      return average.toFixed(1)
    },
    
    // تحديث الإحصائيات
    refreshStats() {
      this.taskStore.loadFromLocalStorage()
      // إضافة تأثير بصري للتحديث
      this.$el.style.opacity = '0.7'
      setTimeout(() => {
        this.$el.style.opacity = '1'
      }, 300)
    }
  }
}
</script>

<style scoped>
.statistics {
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

.main-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1.5rem;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.stat-card.large {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1rem;
  opacity: 0.8;
}

.progress-section {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.progress-section h3 {
  color: white;
  margin-bottom: 1rem;
  text-align: center;
}

.progress-bar {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  height: 20px;
  overflow: hidden;
  margin-bottom: 1rem;
}

.progress-fill {
  background: linear-gradient(90deg, #4CAF50, #8BC34A);
  height: 100%;
  border-radius: 10px;
  transition: width 0.5s ease;
}

.progress-text {
  text-align: center;
  color: white;
  font-size: 1.1rem;
}

.priority-stats {
  margin-bottom: 2rem;
}

.priority-stats h3 {
  color: white;
  text-align: center;
  margin-bottom: 1.5rem;
}

.priority-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.priority-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
}

.priority-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.priority-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.priority-icon {
  font-size: 1.5rem;
}

.priority-name {
  font-weight: bold;
  color: #333;
}

.priority-count {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.priority-percentage {
  color: #666;
  font-size: 1.1rem;
}

.detailed-stats {
  margin-bottom: 2rem;
}

.detailed-stats h3 {
  color: white;
  text-align: center;
  margin-bottom: 1.5rem;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.detail-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.detail-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

.detail-icon {
  font-size: 2rem;
}

.detail-label {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 0.25rem;
}

.detail-value {
  font-size: 1.2rem;
  font-weight: bold;
}

.no-data {
  text-align: center;
  color: white;
  padding: 3rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 2rem;
}

.no-data-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.no-data h3 {
  margin-bottom: 0.5rem;
}

.no-data p {
  margin-bottom: 2rem;
  opacity: 0.8;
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
</style>
