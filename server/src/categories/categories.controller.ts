import { asyncHandler } from "../utils/async-handler.ts"
import * as categoriesService from "./categories.service.ts"
import * as productsService from "../products/products.service.ts"

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await categoriesService.getAllCategories()

  res.json(categories)
})

export const getCategory = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid category ID" })

  const category = await categoriesService.getCategoryById(id)
  if (!category) return res.status(404).json({ error: "Category not found" })

  res.json(category)
})

export const getCategoryProducts = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid category ID" })

  const products = await productsService.getProductsByCategory(id)
  if (!products || products.length === 0) return res.status(404).json({ error: "Category not found" })

  res.json(products)
})
