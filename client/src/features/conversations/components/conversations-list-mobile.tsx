import { useNavigate } from "react-router"
import { useGetConversations } from "../api/get-conversations"
import ConversationItem from "./conversation-item"

export default function ConversationsListMobile() {
  const { data: conversations, isLoading } = useGetConversations()
  const navigate = useNavigate()

  if (isLoading) return <div>Loading...</div>
  if (!conversations) return <div>No conversations yet</div>

  return (
    <div className="h-dvh overflow-y-auto border mt-4">
      <h2 className="text-xl font-medium p-4">Chats</h2>
      {conversations.map((c) => (
        <div key={c.id} onClick={() => navigate(`/messages/${c.id}`)}>
          <ConversationItem conversation={c} />
        </div>
      ))}
    </div>
  )
}
