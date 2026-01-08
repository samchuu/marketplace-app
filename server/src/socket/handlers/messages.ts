import { io } from "../index.ts"

type SocketEvent = "new_message" | "conversation_updated"

export function emitToConversation(event: SocketEvent, conversationId: number) {
  io.to(`conversation:${conversationId}`).emit(event, { conversationId })
}

export function emitToUser(event: SocketEvent, userId: string, conversationId: number) {
  io.to(`user:${userId}`).emit(event, { conversationId })
}
