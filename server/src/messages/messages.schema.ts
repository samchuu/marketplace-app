import z from "zod"

export const messagesRowSchema = z.object({
  id: z.number().int(),
  conversation_id: z.number().int(),
  sender_auth0_id: z.string(),
  content: z.string(),
  created_at: z.string(),
  read_at: z.string().nullable().optional(),
})
