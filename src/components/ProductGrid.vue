<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import type { Product } from '@/types/product'

defineProps<{
  products: Product[]
  isLoading: boolean
}>()
</script>

<template>
  <div v-if="isLoading" class="grid">
    <div v-for="n in 8" :key="n" class="skeleton-card">
      <div class="sk-image"></div>
      <div class="sk-body">
        <div class="sk-line w-30"></div>
        <div class="sk-line"></div>
        <div class="sk-line w-70"></div>
        <div class="sk-footer">
          <div class="sk-line w-40"></div>
          <div class="sk-line w-25"></div>
        </div>
      </div>
    </div>
  </div>

  <div v-else-if="products.length === 0" class="empty">
    
    <p>No se encontraron productos</p>
    <span>Intentalo de nuevo</span>
  </div>

  <div v-else class="grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}



/* ── Skeleton ── */
.skeleton-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.sk-image {
  height: 200px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

.sk-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sk-line {
  height: 12px;
  border-radius: 4px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  width: 100%;
}

.sk-line.w-25 { width: 25%; }
.sk-line.w-30 { width: 30%; }
.sk-line.w-40 { width: 40%; }
.sk-line.w-70 { width: 70%; }

.sk-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 2px;
}

.sk-footer .sk-line {
  flex: none;
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ── Empty state ── */
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 20px;
  gap: 10px;
  color: var(--color-text-muted);
}

.empty-icon {
  font-size: 48px;
  line-height: 1;
}

.empty p {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
}

.empty span {
  font-size: 14px;
}
</style>
