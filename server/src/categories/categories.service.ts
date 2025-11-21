import { pool } from "../db/db.ts"
import type { Category } from "./categories.types.ts"

export async function getAllCategories(): Promise<Category[]> {
  const result = await pool.query<Category>("SELECT * FROM categories")

  return result.rows
}

export async function getCategoryById(id: number): Promise<Category | null> {
  const result = await pool.query<Category>("SELECT * FROM categories WHERE id = $1", [id])

  return result.rows[0] || null
}
