import EmptyView from "@/components/empty-view"
import { useGetConversations } from "@/features/conversations/api/get-conversations"
import ConversationsList from "@/features/conversations/components/conversations-list"
import ConversationsSkeleton from "@/features/conversations/components/conversations-skeleton"
import { useSocketConversations } from "@/features/conversations/hooks/use-socket-conversations"
import MessagesSkeleton from "@/features/messages/components/messages-skeleton"
import MessagesView from "@/features/messages/components/messages-view"
import { useParams } from "react-router"

export default function MessagesPage() {
  const { conversationId } = useParams()
  const { data: conversations, isLoading, isError, error } = useGetConversations()
  useSocketConversations()

  if (isLoading) {
    return (
      <>
        {/* Desktop skeleton */}
        <div className="hidden lg:flex lg:gap-4 lg:h-[calc(100vh-8rem)] lg:my-6">
          <ConversationsSkeleton />
          <MessagesSkeleton />
        </div>
        {/* Mobile skeleton */}
        <div className="lg:hidden -mx-6 h-dvh">
          <ConversationsSkeleton />
        </div>
      </>
    )
  }

  if (isError) return <div className="text-center mt-10 text-red-500">Error {error.message}</div>
  if (!conversations || conversations.length === 0) {
    return <EmptyView title="No conversations yet" description="Once you start a conversation, it will appear here." />
  }

  const activeConversation = conversations.find((c) => c.id.toString() === conversationId)

  return (
    <>
      <div className="hidden md:flex md:gap-4 md:h-[calc(100vh-8rem)] md:my-6">
        <ConversationsList conversations={conversations} />
        <MessagesView conversation={activeConversation} />
      </div>
      <div className="md:hidden -mx-6 h-dvh">
        {conversationId ? <MessagesView conversation={activeConversation} /> : <ConversationsList conversations={conversations} />}
      </div>
    </>
  )
}
