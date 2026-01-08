import app from "./app.ts"
import dotenv from "dotenv"
import { createServer } from "http"
import { initSocket } from "./socket/index.ts"

dotenv.config()

const server = createServer(app)
initSocket(server)

server.listen(process.env.PORT, () => {
  console.log(`Server running at port ${process.env.PORT}`)
})
