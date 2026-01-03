import type { Message } from "../types/message"

interface MessagesProps {
  messages: Message[]
}

export default function Messages({ messages }: MessagesProps) {
  return (
    <div className="pt-4 px-6 lg:px-0 overflow-y-auto flex-1">
      {messages.map((message: Message, index: number) => {
        const isSender = index > 0 && messages[index - 1].isMine !== message.isMine
        return (
          <div
            key={message.id}
            className={`flex ${message.isMine ? "justify-end" : "justify-start"} ${isSender ? "mt-4" : "mt-1"} lg:px-5`}
          >
            <div
              className={`px-3 py-2 text-sm rounded-md max-w-3xs sm:max-w-md ${
                message.isMine ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"
              }`}
            >
              {message.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
