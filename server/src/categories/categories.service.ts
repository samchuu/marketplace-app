import { pool } from "../db/db.ts"
import type { Category, CategoryDB } from "./categories.types.ts"

function mapCategory(row: CategoryDB): Category {
  return {
    id: row.id,
    name: row.name,
    parentId: row.parent_id,
    slug: row.slug,
  }
}

export async function getAllCategories(): Promise<Category[]> {
  const result = await pool.query<CategoryDB>("SELECT * FROM categories")

  return result.rows.map(mapCategory)
}

export async function getCategoryById(id: number): Promise<Category | null> {
  const result = await pool.query<CategoryDB>("SELECT * FROM categories WHERE id = $1", [id])

  return result.rows[0] ? mapCategory(result.rows[0]) : null
}
