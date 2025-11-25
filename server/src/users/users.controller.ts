import { type Request, type Response } from "express"
import * as usersService from "./users.service.ts"
import * as productsService from "../products/products.service.ts"
import { asyncHandler } from "../utils/async-handler.ts"
import { createUserSchema } from "./users.schema.ts"

export const syncUser = asyncHandler(async (req: Request, res: Response) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(400).json({ error: "Missing Auth0 ID" })

  const parsed = createUserSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const { name, nickname, email, picture } = parsed.data

  const existing = await usersService.findUserByAuth0Id(auth0Id)
  if (existing) {
    const updated = await usersService.updateUser(auth0Id, { name, nickname, email, picture })
    return res.json(updated)
  }

  const created = await usersService.createUser({ auth0Id, name, nickname, email, picture })
  res.status(201).json(created)
})

export const getUserPrivateProfile = asyncHandler(async (req: Request, res: Response) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(400).json({ error: "Missing Auth0 ID" })

  const user = await usersService.findUserByAuth0Id(auth0Id)
  if (!user) return res.status(404).json({ error: "User not found" })

  res.json(user)
})

export const getUserPublicProfile = asyncHandler(async (req, res) => {
  const { nickname } = req.params
  const user = await usersService.findUserByNickname(nickname)
  if (!user) return res.status(404).json({ error: "User not found" })

  res.json(user)
})

export const getUserProducts = asyncHandler(async (req, res) => {
  const { nickname } = req.params
  const user = await usersService.findUserByNickname(nickname)
  if (!user) return res.status(404).json({ error: "User not found" })

  const products = await productsService.getProductsByUser(user.auth0Id)
  res.json(products)
})
