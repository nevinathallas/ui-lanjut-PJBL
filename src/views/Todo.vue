<template>
  <h3>To-Do ⏳</h3>
   <form @submit.prevent="submitTodo">
    <input v-model="todo.text" type="text" name="text" placeholder="Add a new todo..." />
    <!-- [FITUR BARU: TODO PRIORITY] Dropdown untuk pilih priority -->
    <select v-model="todo.priority" style="margin-left: 10px;">
      <option value="high">🔴 High</option>
      <option value="medium">🟡 Medium</option>
      <option value="low">🟢 Low</option>
    </select>
    <!-- [END FITUR BARU] -->
    <button style="margin-left: 10px;" :disabled="!todo.text" type="submit">Add</button>
  </form>
   <div>
    <ul>
      <li v-for="pendingTodo in pendingTodos" :key="pendingTodo.id" class="todo-item">
        <!-- [FITUR BARU] Badge icon priority -->
        <span class="priority-badge" :class="`priority-${pendingTodo.priority}`">{{ getPriorityIcon(pendingTodo.priority) }}</span>
        <span style="margin-right: 10px; margin-top: 10px;">{{ pendingTodo.text }}</span>
        <button style="margin-right: 10px; margin-top: 10px;" @click="updateTodo({ ...pendingTodo, isCompleted: true})">Done</button>
        <button style="margin-right: 10px; margin-top: 10px;" @click="destroyTodo(pendingTodo.id)">Remove</button>
      </li>
    </ul>
  </div>
</template>

<script>
import { useTodos } from '@/stores/todos';
import { mapActions, mapState } from 'pinia';

export default {
  name: 'TodoView',
  data: () => ({
    todo: {
      id: null,
      text: null,
      priority: 'medium', // [FITUR BARU] Default priority
      isCompleted: false,
    }
  }),
   computed: {
    ...mapState(useTodos, [
      'pendingTodos',
      'completedTodos',

    ]),
  },
  methods: {
    ...mapActions(useTodos, [
      'storeTodo',
      'updateTodo',
      'destroyTodo',
    ]),
// ========== [FITUR BARU: TODO PRIORITY] ==========
    submitTodo() {
      // Mengirim todo dengan priority ke Pinia store
      this.storeTodo({ text: this.todo.text, priority: this.todo.priority });
      this.todo.text = null;
      this.todo.priority = 'medium'; // Reset ke default
    },
    getPriorityIcon(priority) {
      // Menampilkan icon sesuai priority level
      const icons = { high: '🔴', medium: '🟡', low: '🟢' };
      return icons[priority] || '🟡';
    }
    // ========== [END FITUR BARU] ==========
  }
}
</script>
