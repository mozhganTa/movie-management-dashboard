<script setup lang="ts">
defineProps<{
  label?: string
  placeholder?: string
  modelValue?: string | number | null
  labelWidth?: string
  type?: string
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const updateValue = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="input-wrapper">
    <label v-if="label" class="input-label" :style="labelWidth ? { width: labelWidth } : {}">{{
      label
    }}</label>
    <input
      class="base-input"
      :type="type || 'text'"
      :placeholder="placeholder"
      :value="modelValue ?? ''"
      @input="updateValue"
    />
  </div>
</template>

<style scoped>
.input-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}
.input-label {
  min-width: fit-content;
  flex-shrink: 0;
  color: #5f5767;
  font-size: 12px;
  font-weight: 600;
}
.base-input {
  width: 100%;
  min-width: 0;
  height: 40px;
  flex: 1;
  padding: 8px 12px;
  color: #322b39;
  background: #fbfafc;
  border: 1px solid #ded9e3;
  border-radius: 10px;
  font-size: 12px;
  outline: none;
  transition: 180ms ease;
}
.base-input::placeholder {
  color: #aaa2b1;
}
.base-input:hover {
  border-color: #c8becf;
  background: white;
}
.base-input:focus {
  border-color: #a855f7;
  background: white;
  box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.11);
}
@media (max-width: 520px) {
  .input-wrapper {
    align-items: stretch;
    flex-direction: column;
    gap: 6px;
  }
  .input-label {
    width: auto !important;
  }
}
</style>
