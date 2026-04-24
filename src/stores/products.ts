import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { productApi } from '@/services/api'
import type { Product } from '@/types/product'

const PAGE_SIZE = 8

export const useProductsStore = defineStore('products', () => {
  const allProducts = ref<Product[]>([])
  const categories = ref<string[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const searchQuery = ref('')
  const selectedCategory = ref('')
  const currentPage = ref(1)

  const filteredProducts = computed(() => {
    let result = allProducts.value

    if (selectedCategory.value) {
      result = result.filter((p) => p.category === selectedCategory.value)
    }

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter((p) => p.title.toLowerCase().includes(q))
    }

    return result
  })

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredProducts.value.length / PAGE_SIZE)),
  )

  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * PAGE_SIZE
    return filteredProducts.value.slice(start, start + PAGE_SIZE)
  })

  function setSearch(query: string) {
    searchQuery.value = query
    currentPage.value = 1
  }

  function setCategory(category: string) {
    selectedCategory.value = category
    currentPage.value = 1
  }

  function setPage(page: number) {
    currentPage.value = page
  }

  async function fetchAll() {
    isLoading.value = true
    error.value = null
    try {
      const [products, cats] = await Promise.all([
        productApi.getAll(),
        productApi.getCategories(),
      ])
      allProducts.value = products
      categories.value = cats
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load products'
    } finally {
      isLoading.value = false
    }
  }

  return {
    allProducts,
    categories,
    isLoading,
    error,
    searchQuery,
    selectedCategory,
    currentPage,
    filteredProducts,
    totalPages,
    paginatedProducts,
    setSearch,
    setCategory,
    setPage,
    fetchAll,
  }
})
