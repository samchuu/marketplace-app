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
}

export function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    categoryId: row.category_id,
    createdByAuth0Id: row.created_by_auth0_id,
    createdAt: row.created_at,
  }
}
