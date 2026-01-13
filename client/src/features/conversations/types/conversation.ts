export interface Conversation {
  id: number
  productId: number
  productTitle: string
  otherUserPicture: string
  otherUserNickname: string
  otherUserName: string
  lastMessageAt: string
  latestMessagePreview?: string
  latestMessageReadAt?: string | null
  latestMessageSenderAuth0Id?: string | null
  unreadCount: number
}
