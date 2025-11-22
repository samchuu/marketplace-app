import { afterEach, describe, expect, it, vi } from "vitest"
import request from "supertest"
import app from "../app.ts"
import * as productsService from "../products/products.service.ts"
import { insertTestProduct } from "../tests/utils/factories.ts"

afterEach(() => {
  vi.restoreAllMocks()
})

describe("Categories controller", () => {
  describe("GET /categories", () => {
    it("should return all categories", async () => {
      const res = await request(app).get("/categories")

      expect(res.status).toBe(200)
      expect(Array.isArray(res.body)).toBe(true)
    })
  })

  describe("GET /categories/:id", () => {
    it("should return a category by id", async () => {
      const res = await request(app).get("/categories/1")

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty("id", 1)
    })
  })

  describe("GET /categories/:id/products", () => {
    it("should return category products", async () => {
      const product = await insertTestProduct()
      vi.spyOn(productsService, "getProductsByCategory").mockResolvedValue([product])

      const res = await request(app).get("/categories/1/products")

      expect(res.status).toBe(200)
      expect(Array.isArray(res.body)).toBe(true)
    })

    it("should return 400 for invalid category id", async () => {
      const res = await request(app).get("/categories/invalid/products")

      expect(res.status).toBe(400)
      expect(res.body).toHaveProperty("error", "Invalid category ID")
    })
  })
})
