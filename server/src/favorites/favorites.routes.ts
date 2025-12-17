import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { addFavorite, getFavorites, deleteFavorite } from "./favorites.controller.ts"

const router: Router = Router()

/**
 * @openapi
 * /favorites:
 *   get:
 *     summary: Get all products favorited by the authenticated user
 *     tags:
 *       - Favorites
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of favorited products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       401:
 *         description: Unauthorized - missing or invalid token
 */
router.get("/", validateAccessToken, getFavorites)
/**
 * @openapi
 * /favorites/{productId}:
 *   post:
 *     summary: Add a product to the authenticated user's favorites
 *     tags:
 *       - Favorites
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the product to favorite
 *     responses:
 *       201:
 *         description: Product added to favorites
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FavoriteResponse'
 *       400:
 *         description: Invalid product ID
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: User not found
 */
router.post("/:productId", validateAccessToken, addFavorite)
/**
 * @openapi
 * /favorites/{productId}:
 *   delete:
 *     summary: Remove a product from the authenticated user's favorites
 *     tags:
 *       - Favorites
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the product to remove from favorites
 *     responses:
 *       204:
 *         description: Product removed from favorites
 *       400:
 *         description: Invalid product ID
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: User not found
 */
router.delete("/:productId", validateAccessToken, deleteFavorite)

export default router
