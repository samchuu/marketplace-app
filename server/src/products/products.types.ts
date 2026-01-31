import type z from "zod"
import type { createProductSchema, productRowSchema } from "./products.schema.ts"

export type ProductRow = z.infer<typeof productRowSchema>

export type CreateProduct = z.infer<typeof createProductSchema>

export type ProductOwner = {
  nickname: string
  name: string
  picture: string
  createdAt: string
}

export type ProductStatus = "available" | "reserved" | "sold"

export type Product = {
  id: number
  title: string
  description: string
  price: number
  categoryId: number
  createdByAuth0Id: string
  createdAt: string
  imageKeys: string[]
  imageUrls: string[]
  owner: ProductOwner
  condition: string
  brand: string
  status: ProductStatus
  soldToAuth0Id?: string | null
}

export function mapProduct(row: ProductRow): Product {
  const imageKeys = row.image_keys || []
  const imageUrls = imageKeys.map((key) => `https://${process.env.CLOUDFRONT_URL}/${key}`)

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    categoryId: row.category_id,
    createdByAuth0Id: row.created_by_auth0_id,
    createdAt: row.created_at,
    imageKeys,
    imageUrls,
    owner: {
      nickname: row.owner_nickname,
      name: row.owner_name,
      picture: row.owner_picture,
      createdAt: row.owner_created_at,
    },
    condition: row.condition,
    brand: row.brand,
    status: row.status,
    soldToAuth0Id: row.sold_to_auth0_id || null,
  }
}
