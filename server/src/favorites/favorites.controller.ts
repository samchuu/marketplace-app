import { asyncHandler } from "../utils/async-handler.ts"
import * as usersService from "../users/users.service.ts"
import * as favoritesService from "./favorites.service.ts"

export const addFavorite = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const user = await usersService.findUserByAuth0Id(auth0Id)
  if (!user) return res.status(404).json({ error: "User not found" })

  const productId = Number(req.params.productId)
  if (Number.isNaN(productId)) return res.status(400).json({ error: "Invalid product ID" })

  await favoritesService.addFavoriteProduct(user.id, productId)

  res.status(201).json({ message: "Product added to favorites" })
})

export const getFavorites = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const user = await usersService.findUserByAuth0Id(auth0Id)
  if (!user) return res.status(404).json({ error: "User not found" })

  const favorites = await favoritesService.getFavoritesByUser(user.id)

  res.json(favorites)
})

export const deleteFavorite = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const user = await usersService.findUserByAuth0Id(auth0Id)
  if (!user) return res.status(404).json({ error: "User not found" })

  const productId = Number(req.params.productId)
  if (Number.isNaN(productId)) return res.status(400).json({ error: "Invalid product ID" })

  await favoritesService.removeFavoriteProduct(user.id, productId)

  res.status(204).send()
})
