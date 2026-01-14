import { io } from "../index.ts"

type SocketEvent = "new_message" | "conversation_updated" | "messages_read" | "new_message_notification"

export function emitToConversation(event: SocketEvent, conversationId: number) {
  io.to(`conversation:${conversationId}`).emit(event, { conversationId })
}

export function emitToUser(event: SocketEvent, userId: string, conversationId: number) {
  io.to(`user:${userId}`).emit(event, { conversationId })
}
