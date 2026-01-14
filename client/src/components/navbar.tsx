import { useGetConversations } from "@/features/conversations/api/get-conversations"
import AuthStatus from "../features/auth/components/auth-status"
import Logo from "./logo"
import MobileNav from "./mobile-nav"
import { useSocket } from "@/lib/socket-provider"
import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"

export default function Navbar() {
  const { data: conversations } = useGetConversations()
  const { socket } = useSocket()
  const queryClient = useQueryClient()

  const hasUnreadMessages = conversations?.some((conversation) => conversation.unreadCount) ?? false

  // Listen for new messages
  useEffect(() => {
    if (!socket) return

    const handleNewMessage = () => queryClient.invalidateQueries({ queryKey: ["conversations"] })

    socket.on("new_message_notification", handleNewMessage)

    return () => {
      socket.off("new_message_notification", handleNewMessage)
    }
  }, [socket, queryClient])

  return (
    <header>
      <nav className="py-4">
        <div className="flex justify-between items-center">
          <Logo />
          <div className="md:hidden">
            <MobileNav hasUnreadMessages={hasUnreadMessages} />
          </div>
          <div className="hidden md:flex items-center gap-4">
            <AuthStatus hasUnreadMessages={hasUnreadMessages} />
          </div>
        </div>
      </nav>
    </header>
  )
}
