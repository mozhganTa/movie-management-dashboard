<script setup lang="ts">
import { PhFilmSlate as FilmSlate } from '@phosphor-icons/vue'

defineProps<{ title?: string | null }>()
</script>

<template>
  <header class="toolbar">
    <div class="toolbar__title-wrap">
      <span class="toolbar__icon"><FilmSlate :size="22" weight="duotone" /></span>
      <div>
        <h1 class="toolbar__title">{{ title }}</h1>
        <p class="toolbar__subtitle">مدیریت و مرور آرشیو فیلم‌ها</p>
      </div>
    </div>
    <div v-if="$slots.items" class="toolbar__actions"><slot name="items" /></div>
  </header>
</template>

<style scoped>
.toolbar {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  margin-bottom: 18px;
  padding: 15px 18px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(224, 220, 230, 0.9);
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(53, 39, 68, 0.055);
  backdrop-filter: blur(12px);
}
.toolbar__title-wrap {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}
.toolbar__icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: #9333ea;
  background: #f3e8ff;
  border-radius: 12px;
}
.toolbar__title {
  margin: 0;
  color: #2f2736;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.5;
  white-space: nowrap;
}
.toolbar__subtitle {
  margin: 1px 0 0;
  color: #948a9c;
  font-size: 10px;
}
.toolbar__actions {
  width: min(100%, 480px);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 7px;
}
@media (max-width: 760px) {
  .toolbar {
    align-items: stretch;
    flex-direction: column;
    padding: 14px;
  }
  .toolbar__actions {
    width: 100%;
    justify-content: stretch;
  }
  .toolbar__actions :deep(> div) {
    flex: 1;
    width: auto !important;
  }
}
</style>
