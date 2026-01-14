import { io } from "../socket/index.ts"
import { asyncHandler } from "../utils/async-handler.ts"
import * as messagesService from "./messages.service.ts"
import * as conversationsService from "../conversations/conversations.service.ts"
import { emitToConversation, emitToUser } from "../socket/handlers/messages.ts"

// Get all messages for a conversation
export const getMessagesByConversation = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversationId = Number(req.params.id)

  if (Number.isNaN(conversationId)) return res.status(400).json({ error: "Invalid conversation ID" })

  const messages = await messagesService.getMessages(conversationId, auth0Id)
  res.json(messages)
})

export const sendMessage = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversationId = Number(req.params.id)

  const { content } = req.body
  if (!content) return res.status(400).json({ error: "Message content is required" })

  const message = await messagesService.sendMessage(conversationId, auth0Id, content)

  const participants = await conversationsService.getConversationParticipants(conversationId)
  if (!participants) return res.status(404).json({ error: "Conversation not found" })

  const { buyerAuth0Id, sellerAuth0Id } = participants
  const receiverId = auth0Id === buyerAuth0Id ? sellerAuth0Id : buyerAuth0Id

  emitToConversation("new_message", conversationId)
  emitToUser("conversation_updated", auth0Id, conversationId)
  emitToUser("conversation_updated", receiverId, conversationId)
  emitToUser("new_message_notification", receiverId, conversationId)

  res.status(201).json(message)
})

export const markConversationRead = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversationId = Number(req.params.id)

  await messagesService.markConversationRead(conversationId, auth0Id)

  const participants = await conversationsService.getConversationParticipants(conversationId)
  if (!participants) return res.sendStatus(404)

  // Notify sender that messages were read
  const senderId = auth0Id === participants.buyerAuth0Id ? participants.sellerAuth0Id : participants.buyerAuth0Id

  emitToUser("messages_read", senderId, conversationId)
  emitToConversation("conversation_updated", conversationId)

  res.sendStatus(204)
})
