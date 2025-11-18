import * as productsService from "./products.service.ts"
import { asyncHandler } from "../utils/async-handler.ts"
import { createProductSchema } from "./products.schema.ts"

export const getProducts = asyncHandler(async (req, res) => {
  const data = await productsService.getAllProducts()

  res.json(data)
})

export const getProduct = asyncHandler(async (req, res) => {
  const product = await productsService.getProductById(req.params.id)
  if (!product) return res.status(404).json({ error: "Product not found" })

  res.json(product)
})

export const createProduct = asyncHandler(async (req, res) => {
  const { title, description, price, categoryId } = req.body

  // Validate full payload
  const parsed = createProductSchema.safeParse({
    title,
    description,
    price,
    categoryId,
  })

  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const product = await productsService.insertProduct({ ...parsed.data })

  res.status(201).json(product)
})

export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { title, description, price, categoryId } = req.body

  const parsed = createProductSchema.safeParse({
    title,
    description,
    price,
    categoryId,
  })

  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const updatedProduct = await productsService.updateProductById(id, { ...parsed.data })
  if (!updatedProduct) return res.status(404).json({ error: "Product not found" })

  res.json(updatedProduct)
})

export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params

  const deletedProduct = await productsService.deleteProductById(id)
  if (!deletedProduct) return res.status(404).json({ error: "Product not found" })

  res.sendStatus(204)
})
