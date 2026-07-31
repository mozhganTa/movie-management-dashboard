<script setup lang="ts">
import AppSidebar from './components/AppSidebar.vue'
</script>

<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="main-content"><router-view /></main>
  </div>
</template>

<style>
.app-shell {
  min-height: 100vh;
}
.main-content {
  min-height: 100vh;
  margin-right: 248px;
  padding: 24px;
}
@media (max-width: 900px) {
  .main-content {
    margin-right: 84px;
    padding: 18px;
  }
}
@media (max-width: 640px) {
  .main-content {
    margin-right: 0;
    padding: 14px 14px 92px;
  }
}
</style>
