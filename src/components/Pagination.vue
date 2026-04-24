<script setup lang="ts">
const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  change: [page: number]
}>()

function visiblePages(): (number | '...')[] {
  const { totalPages, currentPage } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)

  const pages: (number | '...')[] = [1]

  if (currentPage > 3) pages.push('...')

  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)
  for (let i = start; i <= end; i++) pages.push(i)

  if (currentPage < totalPages - 2) pages.push('...')
  pages.push(totalPages)

  return pages
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Pagination">
    <button
      class="btn nav"
      :disabled="currentPage === 1"
      aria-label="Previous page"
      @click="emit('change', currentPage - 1)"
    >
      ‹
    </button>

    <template v-for="page in visiblePages()" :key="String(page) + currentPage">
      <span v-if="page === '...'" class="ellipsis">…</span>
      <button
        v-else
        :class="['btn', { active: page === currentPage }]"
        :aria-current="page === currentPage ? 'page' : undefined"
        @click="emit('change', page)"
      >
        {{ page }}
      </button>
    </template>

    <button
      class="btn nav"
      :disabled="currentPage === totalPages"
      aria-label="Next page"
      @click="emit('change', currentPage + 1)"
    >
      ›
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.btn {
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: 14px;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
  font-weight: 600;
}

.btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.btn.nav {
  font-size: 20px;
  line-height: 1;
}

.ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 36px;
  color: var(--color-text-muted);
  font-size: 14px;
  user-select: none;
}
</style>
