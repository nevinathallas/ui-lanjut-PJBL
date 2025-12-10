import { createRouter, createWebHistory } from 'vue-router'
import Todo from '@/views/Todo.vue'
import Completed from '@/views/Completed.vue'
// [FITUR BARU: TODO PRIORITY] Import komponen Priority
import Priority from '@/views/Priority.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Todo },
    { path: '/completed', component: Completed },
    // [FITUR BARU] Dynamic route untuk filter by priority level (high/medium/low)
    { path: '/priority/:level', component: Priority }
  ]
})

export default router

