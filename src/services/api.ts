import type { Product } from '@/types/product'

const BASE_URL = 'https://fakestoreapi.com'

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export const productApi = {
  getAll: () => request<Product[]>('/products'),
  getById: (id: number) => request<Product>(`/products/${id}`),
  getCategories: () => request<string[]>('/products/categories'),
}
