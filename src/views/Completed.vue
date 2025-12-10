<template>
    <h3>Completed ✅</h3>
     <div>
      <ul>
        <li v-for="completedTodo in completedTodos" :key="completedTodo.id">
          {{ completedTodo.text }}
        </li>
      </ul>
    </div>
</template>

<script>
import { useTodos } from '@/stores/todos';
import { mapState } from 'pinia';

import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

export default {
  components: {
    Header,
    Footer,
  },
  computed: {
    ...mapState(useTodos, [
      'completedTodos',
    ])
  }
}
</script>
