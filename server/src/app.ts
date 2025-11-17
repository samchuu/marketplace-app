import express from "express"
import cors from "cors"
import "./db/db.ts"
import { pool } from "./db/db.ts"

const app = express()

app.use(express.json())
app.use(cors())

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1")
    res.json({ status: "ok", db: "connected", timestamp: new Date() })
  } catch (err) {
    res.status(500).json({ status: "error", db: "disconnected", error: err })
  }
})

export default app
