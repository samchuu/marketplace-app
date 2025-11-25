import { describe, it, expect, vi } from "vitest"
import app from "../app.ts"
import request from "supertest"

// Mock auth middleware
vi.mock("../middleware/auth0.middleware.ts", () => ({
  validateAccessToken: (req: any, _res: any, next: any) => {
    req.auth = { payload: { sub: "auth0|testuser2" } }
    next()
  },
}))

describe("Users controller", () => {
  describe("GET /users/me", () => {
    it("should return authenticated user profile", async () => {
      const res = await request(app).get("/users/me")

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty("nickname", "testuser2")
    })
  })

  describe("GET /users/:nickname", () => {
    it("should return user profile if it exists", async () => {
      const res = await request(app).get("/users/testuser1")

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty("nickname", "testuser1")
    })

    it("should return 404 for non-existent user", async () => {
      const res = await request(app).get("/users/nonexistent")

      expect(res.status).toBe(404)
      expect(res.body).toHaveProperty("error", "User not found")
    })
  })

  describe("GET /users/:nickname/products", () => {
    it("should return all user products", async () => {
      const res = await request(app).get("/users/testuser1/products")

      expect(res.status).toBe(200)
      expect(Array.isArray(res.body)).toBe(true)
      expect(res.body.length).toBe(4)
      expect(res.body[0]).toHaveProperty("createdByAuth0Id", "auth0|testuser1")
    })

    it("should return empty array if user has no products", async () => {
      const res = await request(app).get("/users/testuser2/products")

      expect(res.status).toBe(200)
      expect(res.body).toEqual([])
    })
  })

  describe("POST /users/sync", () => {
    it("should create a new user if it does not exist", async () => {
      const res = await request(app).post("/users/sync").send({
        auth0_id: "auth0|testuser3",
        name: "New User",
        nickname: "newuser",
        email: "newtestuser@gmail.com",
        picture: "https://www.examplepic.png",
      })

      expect(res.status).toBe(201)
      expect(res.body).toHaveProperty("nickname", "newuser")
    })
  })
})
