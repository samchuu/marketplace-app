import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import {
  createProduct,
  deleteProduct,
  deleteProductImage,
  getProduct,
  getProducts,
  updateProduct,
  getProductUploadUrls,
  patchProductStatus,
} from "./products.controller.ts"
import { imageUploadLimiter, productCreationLimiter } from "../middleware/rate-limiter.ts"

const router: Router = Router()

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Get all products
 *     tags:
 *       - Products
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Search term to filter products by title or description
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get("/", getProducts)
/**
 * @openapi
 * /products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 */
router.get("/:id", getProduct)
/**
 * @openapi
 * /products:
 *   post:
 *     summary: Create a new product
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProduct'
 *     responses:
 *       201:
 *         description: Product created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 */
router.post("/", validateAccessToken, productCreationLimiter, createProduct)
/**
 * @openapi
 * /products/images:
 *   post:
 *     summary: Generate presigned upload URLs for product images
 *     description: |
 *       Returns a list of presigned URLs for uploading images to storage.
 *       Requires a valid Auth0 JWT.
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *             required:
 *               - files
 *     responses:
 *       200:
 *         description: Presigned upload URLs generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 urls:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       key:
 *                         type: string
 *                       url:
 *                         type: string
 *       401:
 *         description: Unauthorized - missing or invalid token
 */
router.post("/images", validateAccessToken, imageUploadLimiter, getProductUploadUrls)
/**
 * @openapi
 * /products/{id}:
 *   put:
 *     summary: Update an existing product
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProduct'
 *     responses:
 *       200:
 *         description: Product updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 */
router.put("/:id", validateAccessToken, updateProduct)
/**
 * @openapi
 * /products/{id}/status:
 *   patch:
 *     summary: Update the status of a product
 *     description: |
 *       Updates the `status` field of a product. Valid statuses are `"available"`, `"reserved"`, and `"sold"`.
 *       Requires a valid Auth0 JWT.
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the product to update.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - available
 *                   - reserved
 *                   - sold
 *             required:
 *               - status
 *     responses:
 *       200:
 *         description: Product status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Invalid status or request payload
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: Product not found
 */
router.patch("/:id/status", validateAccessToken, patchProductStatus)
/**
 * @openapi
 * /products/{id}:
 *   delete:
 *     summary: Delete a product by ID
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */
router.delete("/:id", validateAccessToken, deleteProduct)
/**
 * @openapi
 * /products/{id}/images/{imageKey}:
 *   delete:
 *     summary: Delete a single product image
 *     description: |
 *       Deletes a specific image associated with a product. This operation removes
 *       the file from storage (S3) and updates the product record to remove
 *       the image reference. Requires a valid Auth0 JWT and ownership of the product.
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the product.
 *       - in: path
 *         name: imageKey
 *         required: true
 *         schema:
 *           type: string
 *         description: The S3 key of the image to delete.
 *     responses:
 *       204:
 *         description: Image deleted successfully.
 *       400:
 *         description: Invalid product ID.
 *       401:
 *         description: Unauthorized - missing or invalid token.
 *       403:
 *         description: Forbidden - user does not own this product.
 *       404:
 *         description: Product or image not found.
 */
router.delete("/:id/images/:imageKey", validateAccessToken, deleteProductImage)

export default router
