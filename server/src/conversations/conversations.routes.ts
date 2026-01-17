import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getConversations, getConversationById, createOrGetConversation } from "./conversations.controller.ts"
import { conversationLimiter } from "../middleware/rate-limiter.ts"

const router = Router()

/**
 * @openapi
 * /conversations:
 *   get:
 *     summary: Get all conversations for the authenticated user
 *     tags:
 *       - Conversations
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of conversations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Conversation'
 *       401:
 *         description: Unauthorized - missing or invalid token
 */
router.get("/", validateAccessToken, getConversations)

/**
 * @openapi
 * /conversations/{id}:
 *   get:
 *     summary: Get a single conversation by ID
 *     tags:
 *       - Conversations
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The conversation ID
 *     responses:
 *       200:
 *         description: Conversation details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Conversation'
 *       400:
 *         description: Invalid conversation ID
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: Conversation not found
 */
router.get("/:id", validateAccessToken, getConversationById)

/**
 * @openapi
 * /conversations:
 *   post:
 *     summary: Create or get an existing conversation
 *     description: |
 *       Creates a new conversation or returns an existing one between a buyer
 *       and seller for a specific product. A buyer cannot create a conversation
 *       with themselves (if they own the product).
 *     tags:
 *       - Conversations
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *                 description: The ID of the product to discuss
 *             required:
 *               - productId
 *     responses:
 *       201:
 *         description: Conversation created or retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Conversation'
 *       400:
 *         description: Missing productId or cannot create conversation with yourself
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: Product not found
 */
router.post("/", validateAccessToken, conversationLimiter, createOrGetConversation)

export default router
