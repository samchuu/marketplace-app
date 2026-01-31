import { randomUUID } from "crypto"
import { pool } from "../db/db.ts"
import { mapProduct, type CreateProduct, type Product, type ProductRow, type ProductStatus } from "./products.types.ts"
import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { s3Client } from "../aws/s3-client.ts"

export async function getAllProducts(query?: string): Promise<Product[]> {
  const sql = `
    SELECT
      p.*,
      u.nickname AS owner_nickname,
      u.name AS owner_name,
      u.picture AS owner_picture,
      u.created_at AS owner_created_at
    FROM products p
    JOIN users u ON u.auth0_id = p.created_by_auth0_id
    ${query ? "WHERE p.title ILIKE $1 OR p.description ILIKE $1" : ""}
  `

  const result = query ? await pool.query<ProductRow>(sql, [`%${query}%`]) : await pool.query<ProductRow>(sql)

  return result.rows.map(mapProduct)
}

export async function getProductById(id: number): Promise<Product | null> {
  const result = await pool.query<ProductRow>(
    `
    SELECT
      p.*,
      u.nickname AS owner_nickname,
      u.name AS owner_name,
      u.picture AS owner_picture,
      u.created_at AS owner_created_at
    FROM products p
    JOIN users u ON u.auth0_id = p.created_by_auth0_id
    WHERE p.id = $1
    `,
    [id],
  )

  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function insertProduct(data: CreateProduct): Promise<Product> {
  const { title, description, price, categoryId, createdByAuth0Id, imageKeys, condition, brand } = data

  const result = await pool.query<ProductRow>(
    `INSERT INTO products (title, description, price, category_id, created_by_auth0_id, image_keys, condition, brand)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    [title, description, price, categoryId, createdByAuth0Id, JSON.stringify(imageKeys), condition, brand],
  )

  return mapProduct(result.rows[0])
}

export async function updateProductById(id: number, data: CreateProduct): Promise<Product | null> {
  const { title, description, price, categoryId, createdByAuth0Id, imageKeys, condition, brand } = data

  const result = await pool.query<ProductRow>(
    `UPDATE products
     SET title=$1, description=$2, price=$3, category_id=$4, created_by_auth0_id=$5, image_keys=$6, condition=$7, brand=$8
     WHERE id=$9
     RETURNING *`,
    [title, description, price, categoryId, createdByAuth0Id, JSON.stringify(imageKeys), condition, brand, id],
  )

  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function updateProductStatus(id: number, status: ProductStatus, soldToAuth0Id?: string | null): Promise<Product | null> {
  const result = await pool.query<ProductRow>(
    `UPDATE products
     SET status=$1, sold_to_auth0_id=$2
     WHERE id=$3
     RETURNING *`,
    [status, soldToAuth0Id, id],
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
  const result = await pool.query<ProductRow>(
    `
    SELECT
      p.*,
      u.nickname AS owner_nickname,
      u.name AS owner_name,
      u.picture AS owner_picture,
      u.created_at AS owner_created_at
    FROM products p
    JOIN users u ON u.auth0_id = p.created_by_auth0_id
    WHERE p.created_by_auth0_id = $1
    `,
    [auth0Id],
  )

  return result.rows.map(mapProduct)
}

export async function deleteProductImageByKey(productId: number, imageKey: string): Promise<Product> {
  const result = await pool.query("SELECT * FROM products WHERE id=$1", [productId])

  const product = mapProduct(result.rows[0])

  const updatedImageKeys = product.imageKeys.filter((key) => key !== imageKey)

  const updatedResult = await pool.query(
    `UPDATE products
     SET image_keys=$1
     WHERE id=$2
     RETURNING *`,
    [JSON.stringify(updatedImageKeys), productId],
  )

  return mapProduct(updatedResult.rows[0])
}

export async function generateUploadUrls(files: { fileType: string }[]) {
  return Promise.all(
    files.map(async (file) => {
      const ext = file.fileType.split("/")[1]
      const key = `${randomUUID()}.${ext}`

      const putCommand = new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET,
        Key: key,
        ContentType: file.fileType,
      })

      const uploadUrl = await getSignedUrl(s3Client, putCommand, { expiresIn: 60 })

      return { uploadUrl, key }
    }),
  )
}

export async function deleteImageFromS3(key: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET,
    Key: key,
  })

  await s3Client.send(command)
}
