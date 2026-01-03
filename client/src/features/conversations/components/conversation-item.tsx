import { Link, useLocation } from "react-router"
import type { Conversation } from "../types/conversation"

interface ConversationItemProps {
  conversation: Conversation
}
export default function ConversationItem({ conversation }: ConversationItemProps) {
  const location = useLocation()
  const isActive = location.pathname === `/messages/${conversation.id}`

  return (
    <Link
      to={`/messages/${conversation.id}`}
      className={`border-b relative block transition-colors duration-150 ${isActive ? "bg-gray-200" : "hover:bg-gray-100"}`}
    >
      {isActive && <span className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r" />}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={conversation.otherUserPicture}
          alt={`${conversation.otherUserName}'s avatar`}
          className="rounded-full w-9 h-9 cursor-pointer"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs lg:text-sm font-medium truncate">{conversation.otherUserName}</p>
          <p className="text-xs lg:text-sm py-0.5 lg:py-1 font-semibold text-gray-600 truncate">{conversation.productTitle}</p>
          <p className="text-xs text-gray-500 truncate">{conversation.latestMessagePreview}</p>
        </div>
      </div>
    </Link>
  )
}
