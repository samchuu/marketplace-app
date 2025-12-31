import type { Conversation } from "../types/conversation"
import ConversationItem from "./conversation-item"

interface ConversationsListProps {
  conversations: Conversation[]
}

export default function ConversationsList({ conversations }: ConversationsListProps) {
  return (
    <div className="flex flex-col bg-gray-100 rounded-xl overflow-y-auto border">
      <h2 className="font-medium text-2xl p-6 border-b">Chats</h2>
      {conversations?.map((conversation, i) => (
        <ConversationItem key={i} conversation={conversation} />
      ))}
    </div>
  )
}
