import { pool } from "../db/db.ts"
import type { CreateProduct, Product, ProductRow } from "./products.types.ts"

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    categoryId: row.category_id,
    createdAt: row.created_at,
  }
}

export async function getAllProducts(): Promise<Product[]> {
  const result = await pool.query<ProductRow>("SELECT * FROM products")

  return result.rows.map(mapProduct)
}

export async function getProductById(id: number): Promise<Product | null> {
  const result = await pool.query<ProductRow>("SELECT * FROM products WHERE id = $1", [id])

  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function insertProduct(data: CreateProduct): Promise<Product> {
  const { title, description, price, categoryId } = data

  const result = await pool.query<ProductRow>(
    `INSERT INTO products (title, description, price, category_id)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [title, description, price, categoryId],
  )

  return mapProduct(result.rows[0])
}

export async function updateProductById(id: number, data: CreateProduct): Promise<Product | null> {
  const { title, description, price, categoryId } = data

  const result = await pool.query<ProductRow>(
    `UPDATE products
     SET title=$1, description=$2, price=$3, category_id=$4
     WHERE id=$5
     RETURNING *`,
    [title, description, price, categoryId, id],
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
