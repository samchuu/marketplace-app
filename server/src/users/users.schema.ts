import { z } from "zod"

export const createUserSchema = z.object({
  auth0_id: z.string(),
  name: z.string(),
  nickname: z.string(),
  email: z.email(),
  picture: z.url(),
})
