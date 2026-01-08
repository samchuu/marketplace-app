import { Server } from "socket.io"
import type { Server as HttpServer } from "http"
import { joinConversation, leaveConversation } from "./handlers/conversation.ts"
import { verifySocketToken } from "./utils/auth.ts"

export let io: Server

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_ORIGIN_URL,
      methods: ["GET", "POST"],
    },
  })

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token
      if (!token) throw new Error("Unauthorized")

      const payload = await verifySocketToken(token)
      socket.data.auth0Id = payload.sub

      next()
    } catch (err) {
      next(new Error("Unauthorized"))
    }
  })

  io.on("connection", (socket) => {
    const auth0Id = socket.data.auth0Id
    socket.join(`user:${auth0Id}`)

    socket.on("join_conversation", (conversationId, cb) => joinConversation(socket, conversationId, auth0Id, cb))
    socket.on("leave_conversation", (conversationId) => leaveConversation(socket, conversationId))
    socket.on("disconnect", () => console.log("🔌 Disconnected:", socket.id))
  })

  return io
}
