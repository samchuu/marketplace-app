import { Socket } from "socket.io"
import { pool } from "../../db/db.ts"

export const joinConversation = async (
  socket: Socket,
  conversationId: number,
  auth0Id: string,
  callback: (res: { success: boolean }) => void,
) => {
  try {
    const res = await pool.query(
      `
      SELECT id FROM conversations
      WHERE id = $1 AND ($2 = buyer_auth0_id OR $2 = seller_auth0_id)
      `,
      [conversationId, auth0Id],
    )

    if (!res.rows.length) throw new Error("Not authorized")

    socket.join(`conversation:${conversationId}`)
    callback({ success: true })
  } catch (err) {
    callback({ success: false })
  }
}

export const leaveConversation = (socket: Socket, conversationId: number) => {
  socket.leave(`conversation:${conversationId}`)
}
