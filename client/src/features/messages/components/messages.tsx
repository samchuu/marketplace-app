import { useRef, useEffect } from "react"
import type { Message } from "../types/message"

interface MessagesProps {
  messages: Message[]
}

export default function Messages({ messages }: MessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [messages])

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
            <span className="text-[10px]">
              {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        )
      })}
    </div>
  )
}
