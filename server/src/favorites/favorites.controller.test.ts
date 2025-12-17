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

describe("Favorites controller", () => {
  describe("POST /favorites/:productId", () => {
    it("should add a product to favorites", async () => {
      const { id: productId } = await insertTestProduct()

      const res = await request(app).post(`/favorites/${productId}`)

      expect(res.status).toBe(201)
      expect(res.body.message).toBe("Product added to favorites")
    })
  })

  describe("GET /favorites", () => {
    it("should get all favorited products", async () => {
      const res = await request(app).get("/favorites")

      expect(res.status).toBe(200)
      expect(Array.isArray(res.body)).toBe(true)
    })
  })

  describe("DELETE /favorites/:productId", () => {
    it("should remove a product from favorites", async () => {
      const { id: productId } = await insertTestProduct()

      await request(app).post(`/favorites/${productId}`)

      const res = await request(app).delete(`/favorites/${productId}`)

      expect(res.status).toBe(204)
    })
  })
})
