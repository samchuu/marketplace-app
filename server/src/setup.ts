import { afterAll, beforeEach, vi } from "vitest"
import { createTestDb } from "./db/test-utils/create-test-db.ts"

// Create in-memory db
const { db, pool, backup } = createTestDb()

// Mock prod db to in-memory db
vi.mock("./db/db.ts", () => ({ pool }))

beforeEach(() => {
  backup.restore()
})

afterAll(async () => {
  await pool.end()
})

export { db, pool, backup }
