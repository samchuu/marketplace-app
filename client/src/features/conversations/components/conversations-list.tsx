import type { Conversation } from "../types/conversation"
import ConversationItem from "./conversation-item"

interface ConversationsListProps {
  conversations: Conversation[]
}

export default function ConversationsList({ conversations }: ConversationsListProps) {
  return (
    <div className="flex-1 flex flex-col bg-[#FBFBFB] rounded-xl overflow-y-auto md:border">
      <h2 className="font-medium text-xl md:text-2xl p-5 border-b">Chats</h2>
      <div className="overflow-y-auto pb-4 md:pb-0">
        {conversations.map((conversation, i) => (
          <ConversationItem key={i} conversation={conversation} />
        ))}
      </div>
    </div>
  )
}
