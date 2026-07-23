<template>
  <header class="header">
    <div class="header-left">
      <h1>Messaging Analytics Tool</h1>
    </div>

    <div class="header-right">
      <span>OSINT Platform</span>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.header {
  height: 70px;
  background: #ffffff;
  border-bottom: 1px solid #e5e5e5;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 0 30px;
}

.header-left h1 {
  margin: 0;
  font-size: 24px;
}

.header-right {
  color: #666;
}
</style>