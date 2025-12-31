import { useGetConversations } from "@/features/conversations/api/get-conversations"
import ConversationsList from "@/features/conversations/components/conversations-list"
import MessagesList from "@/features/messages/components/messages-list"
import { Outlet, useParams } from "react-router"

export default function MessagesPage() {
  const { conversationId } = useParams()
  const { data: conversations, isLoading, isError, error } = useGetConversations()

  if (isLoading) return <div>Loading messages...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error {error.message}</div>
  if (!conversations) return <div>No conversations to see here!</div>

  const activeConversation = conversations.find((c) => c.id.toString() === conversationId)

  return (
    <>
      <div className="hidden lg:flex lg:gap-4 lg:h-screen lg:mt-6">
        <ConversationsList conversations={conversations} />
        <MessagesList conversation={activeConversation} />
      </div>
      <div className="lg:hidden h-screen -mx-6">
        <Outlet />
      </div>
    </>
  )
}
