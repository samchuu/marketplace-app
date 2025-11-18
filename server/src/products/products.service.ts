import { pool } from "../db/db.ts"
import type { CreateProduct, ProductRow } from "./products.types.ts"

export async function getAllProducts(): Promise<ProductRow[]> {
  const result = await pool.query<ProductRow>("SELECT * FROM products")

  return result.rows
}

export async function getProductById(id: string): Promise<ProductRow | null> {
  const result = await pool.query<ProductRow>("SELECT * FROM products WHERE id = $1", [id])

  return result.rows[0] || null
}

export async function insertProduct(data: CreateProduct): Promise<ProductRow> {
  const { title, description, price, categoryId } = data

  const result = await pool.query<ProductRow>(
    `INSERT INTO products (title, description, price, category_id)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [title, description, price, categoryId],
  )

  return result.rows[0]
}

export async function updateProductById(id: string, data: CreateProduct): Promise<ProductRow> {
  const { title, description, price, categoryId } = data

  const result = await pool.query<ProductRow>(
    `UPDATE products
     SET title=$1, description=$2, price=$3, category_id=$4
     WHERE id=$5
     RETURNING *`,
    [title, description, price, categoryId, id],
  )

  return result.rows[0] || null
}

export async function deleteProductById(id: string): Promise<ProductRow | null> {
  const result = await pool.query("DELETE FROM products WHERE id=$1 RETURNING *", [id])

  return result.rows[0] || null
}
