<script setup lang="ts">
import { translateCategory } from '@/utils/categories'

defineProps<{
  categories: string[]
  selected: string
}>()

const emit = defineEmits<{
  select: [category: string]
}>()

function onChange(e: Event) {
  emit('select', (e.target as HTMLSelectElement).value)
}
</script>

<template>
  <div class="select-wrapper">
    <select :value="selected" @change="onChange">
      <option value="">Todas las categorías</option>
      <option v-for="cat in categories" :key="cat" :value="cat">
        {{ translateCategory(cat) }}
      </option>
    </select>
    <svg class="chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
    </svg>
  </div>
</template>

<style scoped>
.select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

select {
  appearance: none;
  -webkit-appearance: none;
  padding: 11px 40px 11px 14px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius);
  font-size: 14px;
  font-family: inherit;
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  outline: none;
  min-width: 180px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.chevron {
  position: absolute;
  right: 10px;
  width: 16px;
  height: 16px;
  color: var(--color-text-muted);
  pointer-events: none;
}

@media (max-width: 480px) {
  select {
    min-width: 0;
    width: 100%;
  }

  .select-wrapper {
    width: 100%;
  }
}
</style>
