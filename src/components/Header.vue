<template>
  <header class="header">
    <h1>My List</h1>
    <nav class="nav-links">
      <RouterLink to="/" style="margin-right: 10px;"> Todo </RouterLink>
      <RouterLink to="/completed" style="margin-right: 10px;"> Completed </RouterLink>
      <!-- ========== [FITUR BARU: TODO PRIORITY] ========== -->
      <!-- Dropdown navigasi untuk filter berdasarkan priority -->
      <span class="priority-dropdown">
        Priority ▾
        <div class="dropdown-content">
          <RouterLink to="/priority/high">🔴 High</RouterLink>
          <RouterLink to="/priority/medium">🟡 Medium</RouterLink>
          <RouterLink to="/priority/low">🟢 Low</RouterLink>
        </div>
      </span>
      <!-- ========== [END FITUR BARU] ========== -->
    </nav>
  </header>
</template>

<script>
export default {
  name: 'AppHeader'
}
</script>

<style scoped>
.nav-links {
  display: flex;
  align-items: center;
}

.priority-dropdown {
  position: relative;
  cursor: pointer;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.95);
  color: #333;
  border-radius: 6px;
  font-weight: 500;
  border: 2px solid rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}

.dropdown-content {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  border-radius: 4px;
  min-width: 120px;
  z-index: 100;
}

.priority-dropdown:hover .dropdown-content {
  display: block;
}

.dropdown-content a {
  display: block;
  padding: 8px 12px;
  text-decoration: none;
  color: #333;
}

.dropdown-content a:hover {
  background: #f5f5f5;
}
</style>

