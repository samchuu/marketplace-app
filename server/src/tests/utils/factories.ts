import { pool } from "../setup.ts"

export async function insertTestProduct() {
  const result = await pool.query(
    `INSERT INTO products (title, description, price, category_id, created_by_auth0_id)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    ["Test Product", "Test Description", 99.99, 1, "auth0|testuser1"],
  )
  return result.rows[0]
}
