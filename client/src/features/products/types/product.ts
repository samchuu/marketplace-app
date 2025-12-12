export interface Product {
  id: number
  title: string
  description: string
  price: number
  categoryId: number
  createdAt: string
  imageKeys: string[]
  imageUrls?: string[]
}
