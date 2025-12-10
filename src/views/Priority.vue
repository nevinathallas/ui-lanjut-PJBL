<!-- ========== [FITUR BARU: TODO PRIORITY] ==========
     File ini adalah VIEW BARU untuk menampilkan todo berdasarkan priority level.
     Menggunakan dynamic route parameter (:level) dan Pinia getters.
     ================================================== -->
<template>
  <div class="priority-view">
    <h3>{{ priorityTitle }} Priority 🎯</h3>
    <div v-if="filteredTodos.length === 0" class="empty-state">
      <p>No {{ level }} priority todos</p>
    </div>
    <div v-else>
      <ul>
        <li v-for="todo in filteredTodos" :key="todo.id" :class="`priority-${todo.priority}`">
          <span class="priority-badge">{{ todo.priority.toUpperCase() }}</span>
          <span class="todo-text">{{ todo.text }}</span>
          <button class="btn-done" @click="updateTodo({ ...todo, isCompleted: true })">Done</button>
          <button class="btn-remove" @click="destroyTodo(todo.id)">Remove</button>
        </li>
      </ul>
    </div>
    <div class="nav-links">
      <router-link to="/priority/high">🔴 High</router-link>
      <router-link to="/priority/medium">🟡 Medium</router-link>
      <router-link to="/priority/low">🟢 Low</router-link>
    </div>
  </div>
</template>

<script>
import { useTodos } from '@/stores/todos';
import { mapActions, mapState } from 'pinia';

export default {
  name: 'PriorityView',
  computed: {
    ...mapState(useTodos, [
      'highPriorityTodos',
      'mediumPriorityTodos',
      'lowPriorityTodos',
    ]),
    level() {
      return this.$route.params.level || 'high';
    },
    priorityTitle() {
      const titles = {
        high: '🔴 High',
        medium: '🟡 Medium',
        low: '🟢 Low'
      };
      return titles[this.level] || 'All';
    },
    filteredTodos() {
      switch (this.level) {
        case 'high':
          return this.highPriorityTodos;
        case 'medium':
          return this.mediumPriorityTodos;
        case 'low':
          return this.lowPriorityTodos;
        default:
          return [];
      }
    }
  },
  methods: {
    ...mapActions(useTodos, [
      'updateTodo',
      'destroyTodo',
    ])
  }
}
</script>

<style scoped>
.priority-view {
  padding: 10px;
}

.empty-state {
  color: #888;
  font-style: italic;
}

.priority-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: bold;
  margin-right: 10px;
}

.priority-high .priority-badge {
  background-color: #ffcdd2;
  color: #c62828;
}

.priority-medium .priority-badge {
  background-color: #fff9c4;
  color: #f57f17;
}

.priority-low .priority-badge {
  background-color: #c8e6c9;
  color: #2e7d32;
}

li {
  margin: 10px 0;
  padding: 8px;
  border-radius: 4px;
  background: #f5f5f5;
}

.todo-text {
  margin-right: 10px;
}

button {
  margin-right: 5px;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-done {
  background-color: #4caf50;
  color: white;
}

.btn-remove {
  background-color: #f44336;
  color: white;
}

.nav-links {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #ddd;
}

.nav-links a {
  margin-right: 15px;
  text-decoration: none;
  color: #1976d2;
}

.nav-links a:hover {
  text-decoration: underline;
}

.nav-links a.router-link-active {
  font-weight: bold;
}
</style>
