import { pool } from "../db/db.ts"
import { mapProduct, type CreateProduct, type Product, type ProductRow } from "./products.types.ts"

export async function getAllProducts(query?: string): Promise<Product[]> {
  if (query) {
    const result = await pool.query<ProductRow>(
      `SELECT * FROM products
       WHERE title ILIKE $1 OR description ILIKE $1`,
      [`%${query}%`],
    )

    return result.rows.map(mapProduct)
  }

  const result = await pool.query<ProductRow>("SELECT * FROM products")

  return result.rows.map(mapProduct)
}

export async function getProductById(id: number): Promise<Product | null> {
  const result = await pool.query<ProductRow>("SELECT * FROM products WHERE id = $1", [id])

  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function insertProduct(data: CreateProduct): Promise<Product> {
  const { title, description, price, categoryId, createdByAuth0Id } = data

  const result = await pool.query<ProductRow>(
    `INSERT INTO products (title, description, price, category_id, created_by_auth0_id)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [title, description, price, categoryId, createdByAuth0Id],
  )

  return mapProduct(result.rows[0])
}

export async function updateProductById(id: number, data: CreateProduct): Promise<Product | null> {
  const { title, description, price, categoryId, createdByAuth0Id } = data

  const result = await pool.query<ProductRow>(
    `UPDATE products
     SET title=$1, description=$2, price=$3, category_id=$4, created_by_auth0_id=$5
     WHERE id=$6
     RETURNING *`,
    [title, description, price, categoryId, createdByAuth0Id, id],
  )

  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function deleteProductById(id: number): Promise<Product | null> {
  const result = await pool.query("DELETE FROM products WHERE id=$1 RETURNING *", [id])

  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function getProductsByCategory(categoryId: number): Promise<Product[]> {
  const result = await pool.query<ProductRow>(
    `
    WITH RECURSIVE category_tree AS (
      SELECT id FROM categories WHERE id = $1
      UNION ALL
      SELECT c.id FROM categories c
      JOIN category_tree ct ON c.parent_id = ct.id
    )
    SELECT p.* FROM products p
    WHERE p.category_id IN (SELECT id FROM category_tree)
  `,
    [categoryId],
  )

  return result.rows.map(mapProduct)
}

export async function getProductsByUser(auth0Id: string): Promise<Product[]> {
  const result = await pool.query<ProductRow>("SELECT * FROM products WHERE created_by_auth0_id=$1", [auth0Id])
  return result.rows.map(mapProduct)
}
