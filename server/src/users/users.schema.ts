import { z } from "zod"

export const createUserSchema = z.object({
  auth0Id: z.string(),
  name: z.string(),
  nickname: z.string(),
  email: z.email(),
  picture: z.url(),
})
