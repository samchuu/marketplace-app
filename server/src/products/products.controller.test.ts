import { describe, it, expect, vi } from "vitest"
import request from "supertest"
import app from "../app.ts"
import { insertTestProduct } from "../tests/utils/factories.ts"

// Mock auth middleware
vi.mock("../middleware/auth0.middleware.ts", () => ({
  validateAccessToken: (req: any, _res: any, next: any) => {
    req.auth = { payload: { sub: "auth0|testuser1" } }
    next()
  },
}))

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
      expect(res.body[0]).toHaveProperty("categoryId")
      expect(res.body[0]).toHaveProperty("brand")
      expect(res.body[0]).toHaveProperty("condition")
      expect(res.body[0]).toHaveProperty("status")
      expect(res.body[0].owner).toHaveProperty("createdAt")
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
      expect(res.body).toHaveProperty("categoryId", 1)
    })

    it("should return 404 for non-existent product", async () => {
      const res = await request(app).get("/products/99999")

      expect(res.status).toBe(404)
      expect(res.body).toHaveProperty("error", "Product not found")
    })
  })

  describe("POST /products", () => {
    it("should create a new product", async () => {
      const res = await request(app)
        .post("/products")
        .send({
          title: "New Product",
          description: "Product Description",
          price: 49.99,
          categoryId: 1,
          createdByAuth0Id: "auth0|testuser1",
          imageKeys: ["key1", "key2"],
          brand: "Test Brand",
          condition: "Like new",
        })

      expect(res.status).toBe(201)
      expect(res.body.title).toBe("New Product")
      expect(res.body.price).toBe(49.99)
      expect(res.body.categoryId).toBe(1)
      expect(res.body.imageKeys).toEqual(["key1", "key2"])
      expect(res.body.brand).toBe("Test Brand")
      expect(res.body.condition).toBe("Like new")
    })
  })

  describe("PUT /products/:id", () => {
    it("should update an existing product", async () => {
      const { id: productId } = await insertTestProduct()

      const res = await request(app)
        .put(`/products/${productId}`)
        .send({
          title: "Updated Product",
          description: "Updated Product Description",
          price: 59.99,
          categoryId: 1,
          imageKeys: ["key1", "key2"],
          imageUrls: ["https://example.com/key1.jpg", "https://example.com/key2.jpg"],
          brand: "Updated Test Brand",
          condition: "Refurbished",
        })

      expect(res.status).toBe(200)
      expect(res.body.title).toBe("Updated Product")
      expect(res.body.description).toBe("Updated Product Description")
      expect(res.body.price).toBe(59.99)
      expect(res.body.imageKeys).toEqual(["key1", "key2"])
      expect(res.body.imageUrls).toHaveLength(2)
      expect(res.body.brand).toBe("Updated Test Brand")
      expect(res.body.condition).toBe("Refurbished")
    })
  })

  describe("PATCH /product/:id/status", () => {
    it("should update the product status", async () => {
      const { id: productId } = await insertTestProduct()
      const res = await request(app).patch(`/products/${productId}/status`).send({ status: "sold", soldToAuth0Id: "auth0|testuser2" })

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty("id", productId)
      expect(res.body).toHaveProperty("status", "sold")
      expect(res.body).toHaveProperty("soldToAuth0Id", "auth0|testuser2")

      const updatedProductRes = await request(app).get(`/products/${productId}`)
      expect(updatedProductRes.body).toHaveProperty("status", "sold")
      expect(updatedProductRes.body).toHaveProperty("soldToAuth0Id", "auth0|testuser2")
    })
  })

  describe("DELETE /products/:id", () => {
    it("should delete an existing product", async () => {
      const { id: productId } = await insertTestProduct()

      const res = await request(app).delete(`/products/${productId}`)

      expect(res.status).toBe(204)
    })
  })

  describe("POST /products/images", () => {
    it("should return presigned URLs for valid files", async () => {
      const res = await request(app)
        .post("/products/images")
        .send({
          files: [
            { fileType: "image/jpeg", size: 1024 * 1024 },
            { fileType: "image/png", size: 1024 * 1024 },
          ],
        })

      expect(res.status).toBe(200)
      expect(res.body).toHaveLength(2)
      expect(res.body[0]).toHaveProperty("uploadUrl")
      expect(res.body[0]).toHaveProperty("key")
    })

    it("should return 400 for empty files array", async () => {
      const res = await request(app).post("/products/images").send({ files: [] })
      expect(res.status).toBe(400)
    })
  })

  describe("DELETE /products/:id/images/:imageKey", () => {
    it("should delete an image key from a product", async () => {
      const product = await insertTestProduct()

      const res = await request(app).delete(`/products/${product.id}/images/key1`)
      expect(res.status).toBe(204)
    })

    it("should return 404 if product does not exist", async () => {
      const res = await request(app).delete("/products/999/images/key1")
      expect(res.status).toBe(404)
    })
  })
})
