import { Pool } from "pg"
import dotenv from "dotenv"

dotenv.config()

export let pool: Pool

pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: true } : false,
})

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err)
  process.exit(-1)
})

console.log(`✅ Postgres pool initialized (${process.env.NODE_ENV})`)
