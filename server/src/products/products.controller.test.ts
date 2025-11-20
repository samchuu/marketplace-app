import { describe, it, expect } from "vitest"
import request from "supertest"
import app from "../app.ts"
import { pool } from "../tests/setup.ts"

async function insertTestProduct() {
  const result = await pool.query(
    `INSERT INTO products (title, description, price, category_id)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    ["Test Product", "Test Description", 99.99, 1],
  )
  return result.rows[0]
}

describe("Products Controller", () => {
  describe("GET /products", () => {
    it("should return all products", async () => {
      const res = await request(app).get("/products")

      expect(res.status).toBe(200)
      expect(res.body.length).toBeGreaterThan(0)
      expect(res.body[0]).toHaveProperty("id")
      expect(res.body[0]).toHaveProperty("title")
      expect(res.body[0]).toHaveProperty("description")
      expect(res.body[0]).toHaveProperty("price")
      expect(res.body[0]).toHaveProperty("category_id")
    })
  })

  describe("GET /products/:id", () => {
    it("should return a product by id", async () => {
      const { id: productId } = await insertTestProduct()

      const res = await request(app).get(`/products/${productId}`)

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty("id", productId)
      expect(res.body).toHaveProperty("title", "Test Product")
      expect(res.body).toHaveProperty("description", "Test Description")
      expect(res.body).toHaveProperty("price", 99.99)
      expect(res.body).toHaveProperty("category_id", 1)
    })

    it("should return 404 for non-existent product", async () => {
      const res = await request(app).get("/products/99999")

      expect(res.status).toBe(404)
      expect(res.body).toHaveProperty("error", "Product not found")
    })
  })

  describe("POST /products", () => {
    it("should create a new product", async () => {
      const res = await request(app).post("/products").send({
        title: "New Product",
        description: "Product Description",
        price: 49.99,
        categoryId: 1,
      })

      expect(res.status).toBe(201)
      expect(res.body.title).toBe("New Product")
      expect(res.body.price).toBe(49.99)
      expect(res.body.category_id).toBe(1)
    })
  })

  describe("PUT /products/:id", () => {
    it("should update an existing product", async () => {
      const { id: productId } = await insertTestProduct()

      const res = await request(app).put(`/products/${productId}`).send({
        title: "Updated Product",
        description: "Updated Product Description",
        price: 59.99,
        categoryId: 1,
      })

      expect(res.status).toBe(200)
      expect(res.body.title).toBe("Updated Product")
      expect(res.body.description).toBe("Updated Product Description")
      expect(res.body.price).toBe(59.99)
    })
  })

  describe("DELETE /products/:id", () => {
    it("should delete an existing product", async () => {
      const { id: productId } = await insertTestProduct()

      const res = await request(app).delete(`/products/${productId}`)

      expect(res.status).toBe(204)

      const check = await pool.query(`SELECT * FROM products WHERE id = $1`, [productId])
      expect(check.rowCount).toBe(0)
    })
  })
})
