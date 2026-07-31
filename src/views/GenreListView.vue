<script setup lang="ts">
import { PhTag as Tag } from '@phosphor-icons/vue'
import Toolbar from '@/components/ui/Toolbar.vue'
</script>

<template>
  <div class="genres-page">
    <Toolbar title="لیست ژانرها" />
    <section class="genres-placeholder">
      <span><Tag :size="34" weight="duotone" /></span>
      <h2>بخش ژانرها در حال تکمیل است</h2>
      <p>ساختار این صفحه آماده است و اطلاعات ژانرها بعداً در این قسمت قرار می‌گیرد.</p>
    </section>
  </div>
</template>

<style scoped>
.genres-page {
  min-height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
}
.genres-placeholder {
  flex: 1;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 30px;
  text-align: center;
  background: white;
  border: 1px solid #e8e5ee;
  border-radius: 18px;
  box-shadow: 0 10px 35px rgba(48, 37, 58, 0.055);
}
.genres-placeholder span {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  color: #9333ea;
  background: #f3e8ff;
  border-radius: 22px;
}
.genres-placeholder h2 {
  margin: 16px 0 5px;
  color: #3d3544;
  font-size: 16px;
  font-weight: 800;
}
.genres-placeholder p {
  margin: 0;
  color: #8b8292;
  font-size: 11px;
}
</style>
