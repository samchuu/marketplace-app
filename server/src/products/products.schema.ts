import z from "zod"

export const productRowSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  category_id: z.number().int(),
  created_by_auth0_id: z.string(),
  created_at: z.string(),
  image_keys: z.array(z.string()).default([]),
})

export const createProductSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.coerce.number().positive(),
  categoryId: z.coerce.number().int(),
  createdByAuth0Id: z.string().min(1),
  imageKeys: z.array(z.string()).default([]),
})
