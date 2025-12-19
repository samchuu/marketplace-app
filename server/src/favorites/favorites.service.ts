import { mapProduct, type Product, type ProductRow } from "../products/products.types.ts"
import { pool } from "../db/db.ts"

export async function addFavoriteProduct(userId: number, productId: number): Promise<void> {
  // Check if product exists and whether user owns it
  const result = await pool.query(
    `
    SELECT 
      p.id,
      CASE WHEN p.created_by_auth0_id = u.auth0_id THEN true ELSE false END as is_owner
    FROM products p
    JOIN users u ON u.id = $1
    WHERE p.id = $2
    `,
    [userId, productId],
  )

  if (!result.rows[0]) throw new Error("Product not found")
  if (result.rows[0].is_owner) throw new Error("Cannot favorite your own product")

  await pool.query(
    `
    INSERT INTO user_favorites (user_id, product_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, product_id) DO NOTHING
    `,
    [userId, productId],
  )
}

export async function removeFavoriteProduct(userId: number, productId: number): Promise<void> {
  await pool.query(`DELETE FROM user_favorites WHERE user_id=$1 AND product_id=$2`, [userId, productId])
}

export async function getFavoritesByUser(userId: number): Promise<Product[]> {
  const result = await pool.query(
    `
    SELECT p.*,
           u.nickname AS owner_nickname,
           u.name AS owner_name,
           u.picture AS owner_picture,
           u.created_at AS owner_created_at,
           true AS is_favorited
    FROM products p
    JOIN users u ON u.auth0_id = p.created_by_auth0_id
    JOIN user_favorites uf ON uf.product_id = p.id
    WHERE uf.user_id = $1
  `,
    [userId],
  )

  return result.rows.map(mapProduct)
}
