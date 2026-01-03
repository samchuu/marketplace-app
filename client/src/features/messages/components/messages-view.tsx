import type { Conversation } from "@/features/conversations/types/conversation"
import MessagesPlaceholder from "./messages-placeholder"
import MessagesViewContent from "./messages-view-content"

interface MessagesViewProps {
  conversation?: Conversation
}

export default function MessagesView({ conversation }: MessagesViewProps) {
  if (!conversation) return <MessagesPlaceholder />

  return <MessagesViewContent conversation={conversation} />
}
