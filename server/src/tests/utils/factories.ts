import { pool } from "../setup.ts"

export async function insertTestProduct() {
  const result = await pool.query(
    `INSERT INTO products (title, description, price, category_id, created_by_auth0_id, image_keys, brand, condition, status, sold_to_auth0_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
    [
      "Test Product",
      "Test Description",
      99.99,
      1,
      "auth0|testuser1",
      JSON.stringify(["key1", "key2"]),
      "Brand test",
      "Like new",
      "available",
      null,
    ],
  )
  return result.rows[0]
}
