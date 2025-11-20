import { Pool } from "pg"
import dotenv from "dotenv"
import { createTestDb } from "../tests/utils/create-test-db.ts"

dotenv.config()

export let pool: Pool

if (process.env.NODE_ENV === "test") {
  // Use in-memory test DB
  const { pool: testPool } = createTestDb()
  pool = testPool
} else {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  })

  pool.on("error", (err) => {
    console.error("Unexpected error on idle client", err)
    process.exit(-1)
  })
}

console.log(`✅ Postgres pool initialized (${process.env.NODE_ENV})`)
