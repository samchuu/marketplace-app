import z from "zod"

export const conversationsRowSchema = z.object({
  id: z.number().int(),
  product_id: z.number().int(),
  product_title: z.string(),
  other_user_nickname: z.string(),
  other_user_picture: z.string(),
  other_user_name: z.string(),
  other_auth0_id: z.string(),
  last_message_at: z.string(),
  latest_message: z.string().optional(),
  latest_message_read_at: z.string().nullable().optional(),
  latest_message_sender_auth0_id: z.string().nullable().optional(),
  unread_count: z.number().optional(),
})
