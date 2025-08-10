import { defineStore } from 'pinia'

// تعريف مخزن المهام باستخدام Pinia
export const useTaskStore = defineStore('tasks', {
  // الحالة (State) - البيانات المخزنة
  state: () => ({
    tasks: [
      // مهام تجريبية للعرض
      {
        id: 1,
        title: 'تعلم Vue.js',
        description: 'دراسة أساسيات Vue.js والراوتينج',
        completed: true,
        priority: 'عالية',
        createdAt: new Date('2024-01-15')
      },
      {
        id: 2,
        title: 'إنشاء مشروع تطبيق',
        description: 'بناء تطبيق إدارة المهام باستخدام Vue',
        completed: false,
        priority: 'متوسطة',
        createdAt: new Date('2024-01-16')
      },
      {
        id: 3,
        title: 'تطبيق State Management',
        description: 'استخدام Pinia لإدارة حالة التطبيق',
        completed: false,
        priority: 'عالية',
        createdAt: new Date('2024-01-17')
      }
    ],
    nextId: 4
  }),

  // الـ Getters - الحصول على البيانات المحسوبة
  getters: {
    // جميع المهام
    allTasks: (state) => state.tasks,
    
    // المهام المكتملة
    completedTasks: (state) => state.tasks.filter(task => task.completed),
    
    // المهام غير المكتملة
    pendingTasks: (state) => state.tasks.filter(task => !task.completed),
    
    // عدد المهام الإجمالي
    totalTasks: (state) => state.tasks.length,
    
    // عدد المهام المكتملة
    completedCount: (state) => state.tasks.filter(task => task.completed).length,
    
    // عدد المهام المعلقة
    pendingCount: (state) => state.tasks.filter(task => !task.completed).length,
    
    // نسبة الإنجاز
    completionPercentage: (state) => {
      if (state.tasks.length === 0) return 0
      return Math.round((state.tasks.filter(task => task.completed).length / state.tasks.length) * 100)
    },
    
    // المهام حسب الأولوية
    tasksByPriority: (state) => {
      const priorities = { 'عالية': [], 'متوسطة': [], 'منخفضة': [] }
      state.tasks.forEach(task => {
        if (priorities[task.priority]) {
          priorities[task.priority].push(task)
        }
      })
      return priorities
    }
  },

  // الـ Actions - العمليات التي تغير الحالة
  actions: {
    // إضافة مهمة جديدة
    addTask(taskData) {
      const newTask = {
        id: this.nextId++,
        title: taskData.title,
        description: taskData.description,
        completed: false,
        priority: taskData.priority || 'متوسطة',
        createdAt: new Date()
      }
      this.tasks.push(newTask)
      
      // حفظ في التخزين المحلي
      this.saveToLocalStorage()
      
      return newTask
    },

    // تحديث حالة المهمة (مكتملة/غير مكتملة)
    toggleTaskCompletion(taskId) {
      const task = this.tasks.find(t => t.id === taskId)
      if (task) {
        task.completed = !task.completed
        this.saveToLocalStorage()
      }
    },

    // حذف مهمة
    deleteTask(taskId) {
      const index = this.tasks.findIndex(t => t.id === taskId)
      if (index > -1) {
        this.tasks.splice(index, 1)
        this.saveToLocalStorage()
      }
    },

    // تحديث مهمة
    updateTask(taskId, updates) {
      const task = this.tasks.find(t => t.id === taskId)
      if (task) {
        Object.assign(task, updates)
        this.saveToLocalStorage()
      }
    },

    // مسح جميع المهام المكتملة
    clearCompletedTasks() {
      this.tasks = this.tasks.filter(task => !task.completed)
      this.saveToLocalStorage()
    },

    // حفظ البيانات في التخزين المحلي
    saveToLocalStorage() {
      localStorage.setItem('vue-tasks', JSON.stringify({
        tasks: this.tasks,
        nextId: this.nextId
      }))
    },

    // تحميل البيانات من التخزين المحلي
    loadFromLocalStorage() {
      const saved = localStorage.getItem('vue-tasks')
      if (saved) {
        const data = JSON.parse(saved)
        this.tasks = data.tasks || []
        this.nextId = data.nextId || 1
        
        // تحويل التواريخ من نص إلى كائن Date
        this.tasks.forEach(task => {
          task.createdAt = new Date(task.createdAt)
        })
      }
    },

    // إعادة تعيين جميع البيانات
    resetStore() {
      this.tasks = []
      this.nextId = 1
      localStorage.removeItem('vue-tasks')
    }
  }
})
