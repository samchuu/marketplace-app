import z from "zod"

export const productRowSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  category_id: z.number().int(),
  created_at: z.string(),
})

export const createProductSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.coerce.number().positive(),
  categoryId: z.coerce.number().int(),
})
