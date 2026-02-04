export type ProductOwner = {
  nickname: string
  name: string
  picture: string
  createdAt: string
}

export interface Product {
  id: number
  title: string
  description: string
  price: number
  categoryId: number
  createdAt: string
  imageKeys: string[]
  imageUrls?: string[]
  createdByAuth0Id?: string
  owner: ProductOwner
  condition: "Unopened" | "New" | "Like New" | "Used" | "Fair"
  brand: string
  status: ProductStatus
  soldToAuth0Id?: string | null
}

export type ProductStatus = "available" | "reserved" | "sold"
