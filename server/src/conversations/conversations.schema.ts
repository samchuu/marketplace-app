import z from "zod"

export const conversationsRowSchema = z.object({
  id: z.number().int(),
  product_id: z.number().int(),
  buyer_auth0_id: z.string(),
  seller_auth0_id: z.string(),
  created_at: z.string(),
  last_message_at: z.string(),
})
