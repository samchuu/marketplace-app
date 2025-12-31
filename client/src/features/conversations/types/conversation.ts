export interface Conversation {
  id: number
  productId: number
  productTitle: string
  otherUserPicture: string
  otherUserNickname: string
  otherUserName: string
  lastMessageAt: string
  latestMessagePreview?: string
}
