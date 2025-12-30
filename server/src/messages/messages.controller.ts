import { asyncHandler } from "../utils/async-handler.ts"
import * as messagesService from "./messages.service.ts"

// Get all messages for a conversation
export const getMessagesByConversation = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversationId = Number(req.params.id)

  if (Number.isNaN(conversationId)) return res.status(400).json({ error: "Invalid conversation ID" })

  const messages = await messagesService.getMessages(conversationId, auth0Id)
  res.json(messages)
})

// Send a message
export const sendMessage = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversationId = Number(req.params.id)
  const { content } = req.body

  if (!content) return res.status(400).json({ error: "Message content is required" })

  const message = await messagesService.sendMessage(conversationId, auth0Id, content)
  res.status(201).json(message)
})
