import { Link, useLocation } from "react-router"
import type { Conversation } from "../types/conversation"
import { useAuth0 } from "@auth0/auth0-react"
import { Check, CheckCheck } from "lucide-react"
import { formatChatTime } from "@/lib/utils"

interface ConversationItemProps {
  conversation: Conversation
}
export default function ConversationItem({ conversation }: ConversationItemProps) {
  const { user } = useAuth0()
  const location = useLocation()
  const isActive = location.pathname === `/messages/${conversation.id}`

  return (
    <Link
      to={`/messages/${conversation.id}`}
      className={`border-b relative block transition-colors duration-150 ${isActive ? "bg-gray-200" : "hover:bg-gray-100"}`}
    >
      {isActive && <span className="absolute left-0 top-0 h-full w-1 bg-gray-400 rounded-r" />}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={conversation.otherUserPicture}
          alt={`${conversation.otherUserName}'s avatar`}
          className="rounded-full w-9 h-9 cursor-pointer"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1 min-w-0">
          <div className="flex justify-between text-gray-500 text-xs">
            <p>{conversation.otherUserName}</p>
            <p>{formatChatTime(conversation.lastMessageAt)}</p>
          </div>
          <p className="text-xs lg:text-sm py-0.5 font-semibold text-gray-700 truncate">{conversation.productTitle}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              {conversation.latestMessageSenderAuth0Id === user?.sub && (
                <>
                  {!conversation.latestMessageReadAt && <Check size={16} className="text-gray-400" />}
                  {conversation.latestMessageReadAt && <CheckCheck size={16} className="text-gray-900" />}
                </>
              )}
              <p className="truncate text-gray-500">{conversation.latestMessagePreview}</p>
            </div>
            {conversation.unreadCount > 0 && (
              <p className="rounded-full bg-red-500 text-white py-0.5 min-w-5 text-center font-medium text-xs">
                {conversation.unreadCount}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
