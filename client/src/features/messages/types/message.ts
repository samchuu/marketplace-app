export interface Message {
  id: number
  conversationId: number
  content: string
  createdAt: string
  isMine: boolean
  readAt: string
}
