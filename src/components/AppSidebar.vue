<script setup lang="ts">
import {
  PhFilmSlate as FilmSlate,
  PhInfo as Info,
  PhListDashes as ListDashes,
  PhPlusCircle as PlusCircle,
  PhSparkle as Sparkle,
} from '@phosphor-icons/vue'

const navItems = [
  { to: '/movies', label: 'لیست فیلم‌ها', icon: FilmSlate },
  { to: '/add-movie', label: 'ثبت فیلم جدید', icon: PlusCircle },
  { to: '/movie-info', label: 'اطلاعات فیلم‌ها', icon: Info },
  { to: '/movie-genres', label: 'لیست ژانرها', icon: ListDashes },
]
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__brand">
      <span class="sidebar__logo"><FilmSlate :size="27" weight="duotone" /></span>
      <div class="sidebar__brand-copy"><strong>سینما پنل</strong><span>مدیریت فیلم‌ها</span></div>
    </div>
    <nav class="sidebar__nav" aria-label="منوی اصلی">
      <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="nav-item">
        <component :is="item.icon" :size="21" weight="duotone" /><span>{{ item.label }}</span>
      </router-link>
    </nav>
    <div class="sidebar__footer"><Sparkle :size="18" weight="fill" /><span>داشبورد فیلم</span></div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  z-index: 30;
  inset: 0 0 0 auto;
  width: 248px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 22px 16px;
  color: #3b2359;
  background:
    radial-gradient(circle at 25% 5%, rgba(255, 255, 255, 0.75), transparent 32%),
    linear-gradient(165deg, #eee5ff 0%, #e9d5ff 55%, #ddd6fe 100%);
  border-left: 1px solid rgba(147, 51, 234, 0.12);
  box-shadow: -10px 0 35px rgba(88, 28, 135, 0.07);
}
.sidebar__brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 4px 6px 24px;
}
.sidebar__logo {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: white;
  background: linear-gradient(145deg, #a855f7, #7e22ce);
  border-radius: 15px;
  box-shadow: 0 10px 20px rgba(126, 34, 206, 0.22);
}
.sidebar__brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.45;
}
.sidebar__brand-copy strong {
  font-size: 15px;
  font-weight: 800;
}
.sidebar__brand-copy span {
  color: #7e6698;
  font-size: 11px;
}
.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 11px;
  min-height: 46px;
  padding: 0 14px;
  color: #65487e;
  border: 1px solid transparent;
  border-radius: 13px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: 180ms ease;
}
.nav-item:hover {
  color: #6b21a8;
  background: rgba(255, 255, 255, 0.55);
  transform: translateX(-2px);
}
.nav-item.router-link-active {
  color: white;
  background: linear-gradient(110deg, #9333ea, #7e22ce);
  box-shadow: 0 9px 20px rgba(126, 34, 206, 0.2);
}
.sidebar__footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding: 12px 14px;
  color: #7e22ce;
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(147, 51, 234, 0.1);
  border-radius: 13px;
  font-size: 11px;
}
@media (max-width: 900px) {
  .sidebar {
    width: 84px;
    align-items: center;
    padding-inline: 12px;
  }
  .sidebar__brand-copy,
  .nav-item span,
  .sidebar__footer span {
    display: none;
  }
  .sidebar__brand {
    padding-inline: 0;
  }
  .sidebar__nav,
  .nav-item {
    width: 100%;
  }
  .nav-item {
    justify-content: center;
    padding: 0;
  }
}
@media (max-width: 640px) {
  .sidebar {
    inset: auto 0 0;
    width: 100%;
    height: 74px;
    flex-direction: row;
    padding: 10px 12px;
    border-top: 1px solid rgba(147, 51, 234, 0.13);
    border-left: 0;
  }
  .sidebar__brand,
  .sidebar__footer {
    display: none;
  }
  .sidebar__nav {
    flex: 1;
    flex-direction: row;
    gap: 5px;
  }
  .nav-item {
    min-height: 52px;
  }
}
</style>
