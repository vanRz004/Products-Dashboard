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
        <div class="card-actions">
          <button class="cart-btn" aria-label="Añadir al carrito">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
            </svg>
          </button>
          <button class="detail-btn" @click="router.push(`/products/${product.id}`)">
            Ver detalles
          </button>
        </div>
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
  gap: 8px;
  margin-top: 4px;
}

.card-actions {
  display: flex;
  gap: 6px;
  align-items: center;
  flex-shrink: 0;
}

.price {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.02em;
}

.cart-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
  flex-shrink: 0;
}

.cart-btn svg {
  width: 16px;
  height: 16px;
}

.cart-btn:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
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
