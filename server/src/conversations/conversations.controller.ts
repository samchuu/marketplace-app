import type { Request, Response } from "express"
import { asyncHandler } from "../utils/async-handler.ts"
import * as conversationsService from "./conversations.service.ts"

// Get all conversations for authenticated user
export const getConversations = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversations = await conversationsService.getConversationsByUser(auth0Id)
  res.json(conversations)
})

// Get single conversation by ID
export const getConversationById = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const conversationId = Number(req.params.id)
  if (Number.isNaN(conversationId)) return res.status(400).json({ error: "Invalid conversation ID" })

  const conversation = await conversationsService.getConversationById(conversationId, auth0Id)
  if (!conversation) return res.status(404).json({ error: "Conversation not found" })

  res.json(conversation)
})

// Create or get conversation
export const createOrGetConversation = asyncHandler(async (req, res) => {
  const auth0Id = req.auth?.payload.sub!
  const { productId } = req.body

  if (!productId) return res.status(400).json({ error: "Missing productId" })

  const conversation = await conversationsService.getOrCreateConversation(auth0Id, productId)
  res.status(201).json(conversation)
})
