<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title?: string
  subtitle?: string
  variant?: 'default' | 'elevated' | 'outlined' | 'bordered'
  padding?: 'none' | 'small' | 'medium' | 'large'
  hoverable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  subtitle: '',
  variant: 'default',
  padding: 'medium',
  hoverable: false,
})

const cardClasses = computed(() => [
  'base-card',
  `base-card--variant-${props.variant}`,
  `base-card--padding-${props.padding}`,
  { 'base-card--hoverable': props.hoverable },
])
</script>

<template>
  <div :class="cardClasses">
    <div v-if="$slots.header || title || subtitle" class="base-card__header">
      <slot name="header">
        <div class="base-card__header-content">
          <h3 v-if="title" class="base-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="base-card__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
    </div>

    <div class="base-card__content">
      <slot><p class="text-gray-500">محتوای کارت اینجا قرار می‌گیرد</p></slot>
    </div>

    <div v-if="$slots.actions" class="base-card__actions">
      <slot name="actions" />
    </div>

    <div v-if="$slots.footer" class="base-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.base-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}
.base-card--variant-default {
  background: white;
  border: 1px solid #e8e5ee;
}
.base-card--variant-elevated {
  border: 1px solid #ebe7ef;
  box-shadow: 0 8px 25px rgba(48, 37, 58, 0.07);
}
.base-card--variant-outlined {
  background: transparent;
  border: 2px solid #e5e7eb;
}
.base-card--variant-bordered {
  border: 1px solid #d1d5db;
  box-shadow: none;
}
.base-card--hoverable {
  cursor: pointer;
}
.base-card--hoverable:hover {
  transform: translateY(-5px);
  border-color: #d8c7e8;
  box-shadow: 0 18px 38px rgba(72, 46, 94, 0.12);
}
.base-card--padding-none .base-card__content {
  padding: 0;
}
.base-card--padding-small .base-card__content {
  padding: 12px;
}
.base-card--padding-medium .base-card__content {
  padding: 20px;
}
.base-card--padding-large .base-card__content {
  padding: 28px;
}
.base-card__header {
  padding: 16px 20px;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
}
.base-card__header-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.base-card__title {
  margin: 0;
  color: #1f2937;
  font-size: 18px;
  font-weight: 600;
}
.base-card__subtitle {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}
.base-card__content {
  padding: 20px;
}
.base-card__actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 12px 16px;
  background: #fbfafc;
  border-top: 1px solid #eeeaf1;
}
.base-card__footer {
  padding: 12px 20px;
  background: white;
  border-top: 1px solid #e5e7eb;
}
</style>
