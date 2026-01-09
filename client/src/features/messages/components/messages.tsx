import type { Conversation } from "@/features/conversations/types/conversation"
import { formatTime } from "@/lib/utils"
import { Check, CheckCheck } from "lucide-react"
import { useEffect, useRef } from "react"
import { useMarkAsRead } from "../api/mark-read-message"
import type { Message } from "../types/message"

interface MessagesProps {
  messages: Message[]
  conversation: Conversation
}

export default function Messages({ messages, conversation }: MessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const markAsReadMutation = useMarkAsRead(conversation.id)

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    if (!conversation.id || !messages.length) return

    const hasUnread = messages.some((msg) => !msg.isMine && !msg.readAt)
    if (!hasUnread) return

    // Only call mutation if there are unread messages
    markAsReadMutation.mutate()
  }, [conversation.id, messages])

  return (
    <div className="pt-4 px-6 lg:px-0 overflow-y-auto flex-1" ref={containerRef}>
      {messages.map((message: Message, index: number) => {
        const isFirstInGroup = index === 0 || messages[index - 1].isMine !== message.isMine

        return (
          <div
            key={message.id}
            className={`flex gap-2 items-center ${message.isMine ? "justify-end" : "justify-start"} ${
              isFirstInGroup ? "mt-4" : "mt-1"
            } lg:px-5`}
          >
            <div
              className={`px-3 py-2 text-sm rounded-md max-w-3xs sm:max-w-md ${message.isMine ? "bg-blue-500 text-white" : "bg-gray-200"}`}
            >
              {message.content}
            </div>

            <span className="text-[10px]">{formatTime(message.createdAt)}</span>
            <span>
              {message.isMine && (
                <>
                  {!message.readAt && <Check size={16} />}
                  {message.readAt && <CheckCheck size={16} />}
                </>
              )}
            </span>
          </div>
        )
      })}
    </div>
  )
}
