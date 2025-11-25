import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getUserPrivateProfile, getUserProducts, getUserPublicProfile, syncUser } from "./users.controller.ts"

const router: Router = Router()

/**
 * @swagger
 * /users/sync:
 *   post:
 *     summary: Create or update a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       200:
 *         description: User updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Validation error
 */
router.post("/sync", validateAccessToken, syncUser)
/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get private profile of authenticated user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Missing Auth0 ID
 *       404:
 *         description: User not found
 */
router.get("/me", validateAccessToken, getUserPrivateProfile)
/**
 * @swagger
 * /users/{nickname}:
 *   get:
 *     summary: Get public profile of a user by nickname
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: nickname
 *         required: true
 *         schema:
 *           type: string
 *         description: Nickname of the user
 *     responses:
 *       200:
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 */
router.get("/:nickname", getUserPublicProfile)
/**
 * @swagger
 * /users/{nickname}/products:
 *   get:
 *     summary: Get all products of a user by nickname
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: nickname
 *         required: true
 *         schema:
 *           type: string
 *         description: Nickname of the user
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       404:
 *         description: User not found
 */
router.get("/:nickname/products", getUserProducts)

export default router
