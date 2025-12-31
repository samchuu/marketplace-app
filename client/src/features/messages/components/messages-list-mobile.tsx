import { useGetConversations } from "@/features/conversations/api/get-conversations"
import { useParams } from "react-router"
import MessagesList from "./messages-list"

export default function MessagesListMobile() {
  const { conversationId } = useParams()
  const { data: conversations } = useGetConversations()

  const conversation = conversations?.find((c) => c.id.toString() === conversationId)
  if (!conversation) return <div>Loading...</div>

  return <MessagesList conversation={conversation} />
}
