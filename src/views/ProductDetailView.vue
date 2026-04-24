<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productApi } from '@/services/api'
import type { Product } from '@/types/product'

const route = useRoute()
const router = useRouter()

const product = ref<Product | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)

// random para calificaciones del producto
function stars(rate: number): string {
  const full = Math.round(rate)
  return '★'.repeat(full) + '☆'.repeat(5 - full)
}

onMounted(async () => {
  try {
    const id = Number(route.params.id)
    if (isNaN(id)) throw new Error('Id inválido')
    product.value = await productApi.getById(id)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Producto no encontrado'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <main class="detail-page">
    <button class="back-btn" @click="router.back()">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z" clip-rule="evenodd" />
      </svg>
      Volver
    </button>

    <!-- skeleton -->
    <div v-if="isLoading" class="detail-card skeleton-card">
      <div class="sk-image"></div>
      <div class="sk-info">
        <div class="sk-line w-30"></div>
        <div class="sk-line w-80"></div>
        <div class="sk-line w-50"></div>
        <div class="sk-line w-20"></div>
        <div class="sk-line"></div>
        <div class="sk-line w-90"></div>
        <div class="sk-line w-80"></div>
      </div>
    </div>

    <!--error -->
    <div v-else-if="error" class="error-state">
      <p>{{ error }}</p>
      <button @click="router.push('/')">Volver</button>
    </div>

    <!-- cetalle del producto seleccionado -->
    <article v-else-if="product" class="detail-card">
      <div class="detail-image">
        <img :src="product.image" :alt="product.title" />
      </div>
      <div class="detail-info">
        <span class="badge">{{ product.category }}</span>
        <h1>{{ product.title }}</h1>

        <div class="rating-row">
          <span class="stars">{{ stars(product.rating.rate) }}</span>
          <span class="rating-value">{{ product.rating.rate }}</span>
          <span class="rating-count">· {{ product.rating.count }} reviews</span>
        </div>

        <div class="price">${{ product.price.toFixed(2) }}</div>

        <p class="description">{{ product.description }}</p>

        <button class="add-to-cart">Añadir al carrito</button>
      </div>
    </article>
  </main>
</template>

<style scoped>
.detail-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 24px 64px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.back-btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.2s;
}

.back-btn svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.back-btn:hover {
  opacity: 0.7;
}

.detail-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 40px;
}

.detail-image {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: var(--radius);
  padding: 32px;
  min-height: 320px;
}

.detail-image img {
  max-height: 320px;
  max-width: 100%;
  object-fit: contain;
}

.detail-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.badge {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-primary);
  background: rgba(79, 70, 229, 0.08);
  padding: 4px 10px;
  border-radius: 4px;
  align-self: flex-start;
}

.detail-info h1 {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-text);
}

.rating-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stars {
  color: #f59e0b;
  font-size: 16px;
  letter-spacing: -0.5px;
}

.rating-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.rating-count {
  font-size: 14px;
  color: var(--color-text-muted);
}

.price {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-text);
}

.description {
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-text-muted);
  flex: 1;
}

.add-to-cart {
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: auto;
}

.add-to-cart:hover {
  background: var(--color-primary-hover);
}

.skeleton-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 40px;
}

.sk-image {
  height: 320px;
  border-radius: var(--radius);
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

.sk-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0;
}

.sk-line {
  height: 14px;
  border-radius: 4px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  width: 100%;
}

.sk-line.w-20 { width: 20%; }
.sk-line.w-30 { width: 30%; }
.sk-line.w-50 { width: 50%; }
.sk-line.w-80 { width: 80%; }
.sk-line.w-90 { width: 90%; }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 20px;
  gap: 16px;
  text-align: center;
}

.error-state p {
  font-size: 16px;
  color: #dc2626;
  font-weight: 500;
}

.error-state button {
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  padding: 10px 20px;
  font-size: 14px;
  font-family: inherit;
  cursor: pointer;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .detail-page {
    padding: 20px 16px 48px;
  }

  .detail-card {
    grid-template-columns: 1fr;
    padding: 24px;
    gap: 24px;
  }

  .skeleton-card {
    padding: 24px;
  }

  .detail-image {
    min-height: 220px;
    padding: 20px;
  }

  .detail-image img {
    max-height: 220px;
  }

  .detail-info h1 {
    font-size: 18px;
  }

  .price {
    font-size: 26px;
  }

  .add-to-cart {
    padding: 13px 20px;
  }

  .sk-image {
    height: 220px;
  }
}
</style>
