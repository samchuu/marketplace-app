import { mapProduct, type Product } from "../products/products.types.ts"
import { pool } from "../db/db.ts"

export async function addFavoriteProduct(userId: number, productId: number): Promise<void> {
  await pool.query(
    `
    INSERT INTO user_favorites (user_id, product_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, product_id) DO NOTHING
    `,
    [userId, productId],
  )
}

export async function getFavoritesByUser(userId: number): Promise<Product[]> {
  const result = await pool.query(
    `
    SELECT p.*,
           u.nickname AS owner_nickname,
           u.name AS owner_name,
           u.picture AS owner_picture,
           u.created_at AS owner_created_at,
           true AS is_favorite
    FROM products p
    JOIN users u ON u.auth0_id = p.created_by_auth0_id
    JOIN user_favorites uf ON uf.product_id = p.id
    WHERE uf.user_id = $1
  `,
    [userId],
  )

  return result.rows.map(mapProduct)
}

export async function removeFavorite(userId: number, productId: number): Promise<void> {
  await pool.query(`DELETE FROM user_favorites WHERE user_id=$1 AND product_id=$2`, [userId, productId])
}
