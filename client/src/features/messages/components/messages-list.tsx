import { Link } from "react-router"
import { useGetConversationMessages } from "../api/get-messages"
import type { Message } from "../types/message"
import type { Conversation } from "@/features/conversations/types/conversation"
import { Separator } from "@/components/ui/separator"

interface MessagesListProps {
  conversation?: Conversation
}

export default function MessagesList({ conversation }: MessagesListProps) {
  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 border rounded-xl">Select a conversation to start chatting</div>
    )
  }

  const { data: messages, isLoading, isError, error } = useGetConversationMessages(conversation.id)

  if (isLoading) return <div>Loading messages...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error {error.message}</div>
  if (!messages) return <div>No messages found</div>

  return (
    <div className="flex-1 flex flex-col bg-gray-100 rounded-xl border h-full">
      <div className="fixed top-0 z-50 lg:relative w-full bg-white lg:bg-transparent">
        <div className="flex items-center gap-4 px-6 lg:px-0">
          <Link to="/messages" className="lg:hidden border bg-gray-200 py-1 px-2 rounded-lg">
            ←
          </Link>
          <Link to={`/users/${conversation.otherUserNickname}`} className="flex items-center gap-2 lg:px-6 py-4 w-full cursor-pointer">
            <img
              src={conversation.otherUserPicture}
              alt={`${conversation.otherUserName}'s avatar`}
              className="rounded-full w-10 h-10 cursor-pointer"
              referrerPolicy="no-referrer"
            />
            <p className="text-xs font-semibold">{conversation.otherUserName}</p>
          </Link>
        </div>
        <Separator />
      </div>
      <div className="mt-8 lg:mt-4 px-6 lg:px-0">
        {messages.map((message: Message, index: number) => {
          const isSender = index > 0 && messages[index - 1].isMine !== message.isMine
          return (
            <div
              key={message.id}
              className={`flex ${message.isMine ? "justify-end" : "justify-start"} ${isSender ? "mt-4" : "mt-1"} lg:px-5`}
            >
              <div className={`px-3 py-2 text-sm rounded-md ${message.isMine ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"}`}>
                {message.content}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
