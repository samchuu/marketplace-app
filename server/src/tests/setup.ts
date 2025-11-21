import { afterAll, beforeEach, vi } from "vitest"
import { createTestDb } from "./utils/create-test-db.ts"

// Create in-memory db
const { pool, backup } = createTestDb()

// Mock prod db to in-memory db
vi.mock("../db/db.ts", () => ({ pool }))

beforeEach(() => {
  backup.restore()
})

afterAll(async () => {
  await pool.end()
})

export { pool, backup }
