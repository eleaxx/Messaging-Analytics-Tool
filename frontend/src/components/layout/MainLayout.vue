<template>
  <div class="layout">

    <Sidebar />

    <div class="main-content">

      <Header />

      <main class="content">
        <router-view />
      </main>

    </div>

  </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
}

.main-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.content {
  flex: 1;
  padding: 25px;
  overflow-y: auto;
  background: #f5f6fa;
}
</style>