import type z from "zod"
import type { createProductSchema, productRowSchema } from "./products.schema.ts"

export type ProductRow = z.infer<typeof productRowSchema>

export type CreateProduct = z.infer<typeof createProductSchema>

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
  }
}
