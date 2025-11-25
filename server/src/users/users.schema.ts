import { z } from "zod"

export const createUserSchema = z.object({
  name: z.string(),
  nickname: z.string(),
  email: z.email(),
  picture: z.url(),
})
