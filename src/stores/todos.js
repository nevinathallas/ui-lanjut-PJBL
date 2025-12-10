import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: 0,
    todos: [],
  }),
  getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.isCompleted)
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted)
    },
    // ========== [FITUR BARU: TODO PRIORITY] ==========
    // Getter untuk filter todo berdasarkan level priority
    highPriorityTodos: (state) => {
      return state.todos.filter(todo => todo.priority === 'high' && !todo.isCompleted)
    },
    mediumPriorityTodos: (state) => {
      return state.todos.filter(todo => todo.priority === 'medium' && !todo.isCompleted)
    },
    lowPriorityTodos: (state) => {
      return state.todos.filter(todo => todo.priority === 'low' && !todo.isCompleted)
    },
todosByPriority: (state) => (priority) => {
      return state.todos.filter(todo => todo.priority === priority && !todo.isCompleted)
    }
    // ========== [END FITUR BARU] ==========
  },
  actions: {
    // [FITUR BARU] Menambahkan field priority dengan default 'medium'
    storeTodo(payload) {
      this.todos.push({ id: this.nextId++, text: payload.text, priority: payload.priority || 'medium', isCompleted: false })
    },
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)
      if (index != -1) {
        this.todos[index] = { ...this.todos[index], text: payload.text, isCompleted: payload.isCompleted }
      }
    },
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)

      if (index > -1 && index < this.todos.length) {
        this.todos.splice(index, 1)
      }
    },
  },
})
