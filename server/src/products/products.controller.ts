import * as productsService from "./products.service.ts"
import { asyncHandler } from "../utils/async-handler.ts"
import { createProductSchema } from "./products.schema.ts"

export const getProducts = asyncHandler(async (req, res) => {
  const q = req.query.q?.toString()
  const product = await productsService.getAllProducts(q)

  const productsDto = product.map(({ createdByAuth0Id, ...p }) => p)

  res.json(productsDto)
})

export const getProduct = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid product ID" })

  const product = await productsService.getProductById(id)
  if (!product) return res.status(404).json({ error: "Product not found" })

  const { createdByAuth0Id, ...productDto } = product

  res.json(productDto)
})

export const createProduct = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const { title, description, price, categoryId } = req.body

  // Validate full payload
  const parsed = createProductSchema.safeParse({
    title,
    description,
    price,
    categoryId,
    createdByAuth0Id: auth0Id,
  })

  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const product = await productsService.insertProduct({ ...parsed.data })
  const { createdByAuth0Id, ...productDto } = product

  res.status(201).json(productDto)
})

export const updateProduct = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid product ID" })

  const { title, description, price, categoryId } = req.body

  const parsed = createProductSchema.safeParse({
    title,
    description,
    price,
    categoryId,
    createdByAuth0Id: auth0Id,
  })

  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const updatedProduct = await productsService.updateProductById(id, { ...parsed.data })
  if (!updatedProduct) return res.status(404).json({ error: "Product not found" })

  const { createdByAuth0Id, ...productDto } = updatedProduct

  res.json(productDto)
})

export const deleteProduct = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid product ID" })

  const deletedProduct = await productsService.deleteProductById(id)
  if (!deletedProduct) return res.status(404).json({ error: "Product not found" })

  res.sendStatus(204)
})
