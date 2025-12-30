import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getConversations, getConversationById, createOrGetConversation } from "./converstations.controller.ts"

const router = Router()

// Get all conversations for the authenticated user
router.get("/", validateAccessToken, getConversations)

// Get a single conversation by ID
router.get("/:id", validateAccessToken, getConversationById)

// Create or get a conversation (buyer starts chat)
router.post("/", validateAccessToken, createOrGetConversation)

export default router
