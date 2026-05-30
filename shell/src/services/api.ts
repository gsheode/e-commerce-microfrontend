const BASE_URL = 'https://dummyjson.com'

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  thumbnail: string
  images: string[]
}

export interface Category {
  name: string
  slug: string
}

export const api = {
  async getProducts(): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products`)
    const data = await response.json()
    return data.products
  },

  async getCategories(): Promise<string[]> {
    const response = await fetch(`${BASE_URL}/products/categories`)
    return response.json()
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products/category/${category}`)
    const data = await response.json()
    return data.products
  },

  async searchProducts(query: string): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products/search?q=${query}`)
    const data = await response.json()
    return data.products
  },
}
