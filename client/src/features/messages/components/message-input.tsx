import { Send } from "lucide-react"
import { useState } from "react"
import { useSendMessage } from "../api/send-message"
import type { Conversation } from "@/features/conversations/types/conversation"

interface MessageInputProps {
  conversation: Conversation
}

export default function MessageInput({ conversation }: MessageInputProps) {
  const [inputText, setInputText] = useState("")
  const sendMessageMutation = useSendMessage(conversation.id)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!inputText.trim()) return

    sendMessageMutation.mutate(inputText)
    setInputText("")
  }

  return (
    <form className="py-4" onSubmit={handleSubmit}>
      <div className="flex gap-2 items-center px-5">
        <input
          name="content"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="bg-white w-full p-2 rounded-full pl-4 text-sm border focus:outline-none"
          type="text"
          placeholder="Type a message..."
        />
        <button type="submit" className="bg-white rounded-full p-3 cursor-pointer">
          <Send size={18} />
        </button>
      </div>
    </form>
  )
}
