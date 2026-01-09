import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getMessagesByConversation, markConversationRead, sendMessage } from "./messages.controller.ts"

const router = Router({ mergeParams: true })

// Get all messages for a conversation
router.get("/", validateAccessToken, getMessagesByConversation)

// Send a message in a conversation
router.post("/", validateAccessToken, sendMessage)

router.patch("/read", validateAccessToken, markConversationRead)

export default router
