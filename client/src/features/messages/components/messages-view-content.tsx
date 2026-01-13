import type { Conversation } from "@/features/conversations/types/conversation"
import { useGetConversationMessages } from "../api/get-messages"
import { useSocketMessages } from "../hooks/use-socket-messages"
import MessageHeader from "./message-header"
import MessageInput from "./message-input"
import Messages from "./messages"
import MessagesSkeleton from "./messages-skeleton"

interface MessagesViewContentProps {
  conversation: Conversation
}

export default function MessagesViewContent({ conversation }: MessagesViewContentProps) {
  const { data: messages, isLoading, isError, error } = useGetConversationMessages(conversation.id)
  useSocketMessages(conversation.id)

  if (isLoading) return <MessagesSkeleton />
  if (isError) return <div className="text-center mt-10 text-red-500">Error {error?.message}</div>
  if (!messages) return null

  return (
    <div className="flex-2 flex flex-col h-dvh md:h-full bg-[#FBFBFB] rounded-xl border">
      <MessageHeader conversation={conversation} />
      <Messages messages={messages} conversation={conversation} />
      <MessageInput conversation={conversation} />
    </div>
  )
}
