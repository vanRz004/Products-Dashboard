<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import Pagination from '@/components/Pagination.vue'

const store = useProductsStore()

onMounted(() => {
  if (store.allProducts.length === 0) {
    store.fetchAll()
  }
})
</script>

<template>
  <main class="dashboard">

    <div class="controls">
      <CategoryFilter
        v-if="store.categories.length"
        :categories="store.categories"
        :selected="store.selectedCategory"
        @select="store.setCategory"
      />
      <SearchBar @search="store.setSearch" />
    </div>

    <p v-if="!store.isLoading" class="results-count">
      Mostrando {{ store.paginatedProducts.length }} de {{ store.filteredProducts.length }} productos
    </p>

    <div v-if="store.error" class="error-banner">
      <span> {{ store.error }}</span>
      <button @click="store.fetchAll">Reintentar</button>
    </div>

    <div class="grid-wrapper">
      <ProductGrid :products="store.paginatedProducts" :is-loading="store.isLoading" />
    </div>

    <Pagination
      :current-page="store.currentPage"
      :total-pages="store.totalPages"
      @change="store.setPage"
    />
  </main>
</template>

<style scoped>
.dashboard {
  padding: 24px 24px 64px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.controls {
  display: flex;
  gap: 12px;
  width: 100%;
  align-items: center;
}

.results-count {
  font-size: 13px;
  color: var(--color-text-muted);
}

.grid-wrapper {
  width: 100%;
}

.error-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
  padding: 12px 16px;
  border-radius: var(--radius);
  font-size: 14px;
}

.error-banner button {
  background: #dc2626;
  color: #fff;
  border: none;
  border-radius: var(--radius);
  padding: 6px 14px;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
}

@media (max-width: 640px) {
  .dashboard {
    padding: 16px 16px 48px;
  }

  .controls {
    flex-wrap: wrap;
  }
}
</style>
