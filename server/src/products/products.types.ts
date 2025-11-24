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
  createdAt: string
}
