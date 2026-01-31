import { DeleteObjectCommand } from "@aws-sdk/client-s3"
import { s3Client } from "../aws/s3-client.ts"
import { asyncHandler } from "../utils/async-handler.ts"
import { createProductSchema, updateProductStatusSchema } from "./products.schema.ts"
import * as productsService from "./products.service.ts"

export const getProducts = asyncHandler(async (req, res) => {
  const q = req.query.q?.toString()
  const product = await productsService.getAllProducts(q)

  res.json(product)
})

export const getProduct = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid product ID" })

  const product = await productsService.getProductById(id)
  if (!product) return res.status(404).json({ error: "Product not found" })

  res.json(product)
})

export const createProduct = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const { title, description, price, categoryId, imageKeys, condition, brand } = req.body

  // Validate full payload
  const parsed = createProductSchema.safeParse({
    title,
    description,
    price,
    categoryId,
    createdByAuth0Id: auth0Id,
    imageKeys,
    condition,
    brand,
  })

  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const product = await productsService.insertProduct({ ...parsed.data })

  res.status(201).json(product)
})

export const updateProduct = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid product ID" })

  const { title, description, price, categoryId, imageKeys, condition, brand } = req.body

  const parsed = createProductSchema.safeParse({
    title,
    description,
    price,
    categoryId,
    createdByAuth0Id: auth0Id,
    imageKeys,
    condition,
    brand,
  })

  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const updatedProduct = await productsService.updateProductById(id, { ...parsed.data })
  if (!updatedProduct) return res.status(404).json({ error: "Product not found" })

  res.json(updatedProduct)
})

export const patchProductStatus = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })
  const id = Number(req.params.id)

  const parsed = updateProductStatusSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error })

  const { status, soldToAuth0Id } = parsed.data

  const existingProduct = await productsService.getProductById(id)
  if (!existingProduct) return res.status(404).json({ error: "Product not found" })
  if (existingProduct.status === "sold") return res.status(400).json({ error: "Cannot update a product that is already sold" })

  if (status === "sold" && !soldToAuth0Id) return res.status(400).json({ error: "Must provide soldToAuth0Id when marking as sold" })

  const updatedProduct = await productsService.updateProductStatus(id, status, soldToAuth0Id)
  res.status(200).json(updatedProduct)
})

export const deleteProduct = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const id = Number(req.params.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid product ID" })

  const product = await productsService.getProductById(id)
  if (!product) return res.status(404).json({ error: "Product not found" })
  if (product.createdByAuth0Id !== auth0Id) return res.status(403).json({ error: "Forbidden" })

  // Delete all images from S3
  const deleteCommands = product.imageKeys.map(
    (key) =>
      new DeleteObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET,
        Key: key,
      }),
  )

  await Promise.all(deleteCommands.map((cmd) => s3Client.send(cmd)))

  // Delete product from db
  const deletedProduct = await productsService.deleteProductById(id)
  if (!deletedProduct) return res.status(404).json({ error: "Product not found" })

  res.sendStatus(204)
})

export const getProductUploadUrls = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const MAX_FILE_SIZE = 5 * 1024 * 1024
  const MAX_FILES = 5
  const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"]

  const { files } = req.body
  if (!files || !Array.isArray(files) || files.length === 0) return res.status(400).json({ error: "No files provided" })
  if (files.length > MAX_FILES) return res.status(400).json({ error: `Maximum ${MAX_FILES} images allowed per upload` })

  for (const file of files) {
    if (!file.fileType || !ALLOWED_TYPES.includes(file.fileType)) {
      return res.status(400).json({ error: `Unsupported file type: ${file.fileType}` })
    }

    if (!file.size || file.size > MAX_FILE_SIZE) return res.status(400).json({ error: `File too large: ${file.size}` })
  }

  const result = await productsService.generateUploadUrls(files)
  res.status(200).json(result)
})

export const deleteProductImage = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub
  if (!auth0Id) return res.status(401).json({ error: "Unauthorized" })

  const productId = Number(req.params.id)
  const imageKey = req.params.imageKey

  const product = await productsService.getProductById(productId)
  if (!product) return res.status(404).json({ error: "Product not found" })
  if (product.createdByAuth0Id !== auth0Id) return res.status(403).json({ error: "Forbidden" })

  // Delete from S3
  await productsService.deleteImageFromS3(imageKey)

  // Update DB
  await productsService.deleteProductImageByKey(productId, imageKey)

  res.sendStatus(204)
})
