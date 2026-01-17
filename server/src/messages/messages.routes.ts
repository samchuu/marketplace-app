import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getMessagesByConversation, markConversationRead, sendMessage } from "./messages.controller.ts"
import { messageLimiter } from "../middleware/rate-limiter.ts"

const router = Router({ mergeParams: true })

/**
 * @openapi
 * /conversations/{id}/messages:
 *   get:
 *     summary: Get all messages for a conversation
 *     tags:
 *       - Messages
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
 *         description: List of messages
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Message'
 *       400:
 *         description: Invalid conversation ID
 *       401:
 *         description: Unauthorized - missing or invalid token
 */
router.get("/", validateAccessToken, getMessagesByConversation)

/**
 * @openapi
 * /conversations/{id}/messages:
 *   post:
 *     summary: Send a message in a conversation
 *     description: |
 *       Sends a new message in a conversation. This triggers real-time events
 *       via Socket.IO to notify the other participant.
 *     tags:
 *       - Messages
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The conversation ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *                 description: The message content
 *             required:
 *               - content
 *     responses:
 *       201:
 *         description: Message sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Message'
 *       400:
 *         description: Missing message content
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: Conversation not found
 */
router.post("/", validateAccessToken, messageLimiter, sendMessage)

/**
 * @openapi
 * /conversations/{id}/messages/read:
 *   patch:
 *     summary: Mark all messages in a conversation as read
 *     description: |
 *       Marks all unread messages from the other participant as read.
 *       Triggers real-time Socket.IO events to update read receipts.
 *     tags:
 *       - Messages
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
 *       204:
 *         description: Messages marked as read
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       404:
 *         description: Conversation not found
 */
router.patch("/read", validateAccessToken, markConversationRead)

export default router
