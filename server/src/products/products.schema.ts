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
  owner_nickname: z.string(),
  owner_name: z.string(),
  owner_picture: z.string(),
  owner_created_at: z.string(),
  condition: z.string(),
  brand: z.string(),
  status: z.enum(["available", "reserved", "sold"]),
  sold_to_auth0_id: z.string().nullable().optional(),
})

export const createProductSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.coerce.number().positive(),
  categoryId: z.coerce.number().int(),
  createdByAuth0Id: z.string().min(1),
  imageKeys: z.array(z.string()).default([]),
  condition: z.string().min(1),
  brand: z.string().min(1),
})

export const updateProductStatusSchema = z.object({
  status: z.enum(["available", "reserved", "sold"]),
  soldToAuth0Id: z.string().nullable().optional(),
})
