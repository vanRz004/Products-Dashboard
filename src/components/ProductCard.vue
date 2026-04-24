<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Product } from '@/types/product'
import { translateCategory } from '@/utils/categories'

defineProps<{ product: Product }>()

const router = useRouter()
</script>

<template>
  <article class="product-card">
    <div class="card-image">
      <img :src="product.image" :alt="product.title" loading="lazy" />
    </div>
    <div class="card-body">
      <span class="badge">{{ translateCategory(product.category) }}</span>
      <h3 class="title">{{ product.title }}</h3>
      <div class="rating">
        <span class="star">★</span>
        <span class="rate">{{ product.rating.rate }}</span>
        <span class="count">({{ product.rating.count }} reseñas)</span>
      </div>
      <div class="card-footer">
        <span class="price">${{ product.price.toFixed(2) }}</span>
        <button class="detail-btn" @click="router.push(`/products/${product.id}`)">
          Ver detalles
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s, transform 0.2s;
}

.product-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.card-image {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #f8f9fa;
  border-bottom: 1px solid var(--color-border);
}

.card-image img {
  max-height: 152px;
  max-width: 100%;
  object-fit: contain;
}

.card-body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.badge {
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-muted);
  background: #f3f4f6;
  border: 1px solid var(--color-border);
  padding: 3px 8px;
  border-radius: 4px;
  align-self: flex-start;
}

.title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.45;
  flex: 1;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
}

.star {
  color: #f59e0b;
  font-size: 14px;
}

.rate {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}

.count {
  font-size: 12px;
  color: var(--color-text-muted);
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 4px;
}

.price {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.02em;
}

.detail-btn {
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s;
}

.detail-btn:hover {
  background: var(--color-primary-hover);
}

@media (max-width: 480px) {
  .card-image {
    height: 140px;
    padding: 16px;
  }

  .card-image img {
    max-height: 108px;
  }

  .card-body {
    padding: 10px 12px 12px;
    gap: 6px;
  }

  .title {
    font-size: 12px;
  }

  .price {
    font-size: 15px;
  }

  .detail-btn {
    padding: 7px 10px;
    font-size: 12px;
  }
}
</style>
