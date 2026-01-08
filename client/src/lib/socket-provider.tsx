import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { io, Socket } from "socket.io-client"
import { useAuth0 } from "@auth0/auth0-react"
import { API_URL } from "@/config/config"

interface SocketContextValue {
  socket: Socket | null
}

const SocketContext = createContext<SocketContextValue>({ socket: null })

export function SocketProvider({ children }: { children: ReactNode }) {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0()
  const [socket, setSocket] = useState<Socket | null>(null)
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    if (!isAuthenticated) return
    if (socketRef.current) return

    const init = async () => {
      const token = await getAccessTokenSilently()
      const socketInstance = io(API_URL, { auth: { token } })

      socketRef.current = socketInstance
      setSocket(socketInstance)
    }

    init()

    return () => {
      socketRef.current?.disconnect()
      socketRef.current = null
      setSocket(null)
    }
  }, [isAuthenticated])

  return <SocketContext.Provider value={{ socket }}>{children}</SocketContext.Provider>
}

export function useSocket() {
  return useContext(SocketContext)
}
