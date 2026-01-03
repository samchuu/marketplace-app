import type { Conversation } from "@/features/conversations/types/conversation"
import { Link } from "react-router"

interface MessageHeaderProps {
  conversation: Conversation
}

export default function MessageHeader({ conversation }: MessageHeaderProps) {
  return (
    <div className="bg-white md:bg-transparent border-b">
      <div className="flex items-center gap-4 px-6 md:px-0">
        <Link
          to="/messages"
          className="md:hidden border shadow-md bg-gray-100 hover:bg-gray-300 transition-colors duration-150 py-1 px-2 rounded-lg"
        >
          ←
        </Link>
        <Link to={`/users/${conversation.otherUserNickname}`} className="flex items-center gap-2 md:px-6 py-4 w-full cursor-pointer">
          <img
            src={conversation.otherUserPicture}
            alt={`${conversation.otherUserName}'s avatar`}
            className="rounded-full w-10 h-10 cursor-pointer"
            referrerPolicy="no-referrer"
          />
          <p className="text-xs font-semibold">{conversation.otherUserName}</p>
        </Link>
      </div>
    </div>
  )
}
