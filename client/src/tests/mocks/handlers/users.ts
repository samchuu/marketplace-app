import { API_URL } from "@/config/config"
import { http, HttpResponse } from "msw"

export const handlers = [
  http.post(`${API_URL}/users/sync`, () => {
    return HttpResponse.json({
      name: "Test User",
      email: "test@example.com",
      nickname: "testuser",
      picture: "https://example.com/avatar.png",
    })
  }),

  http.get(`${API_URL}/users/testuser`, () => {
    return HttpResponse.json({
      auth0Id: "auth0|testuser3",
      name: "Test User",
      email: "test@example.com",
      nickname: "testuser",
      picture: "https://example.com/avatar.png",
    })
  }),

  http.get(`${API_URL}/users/testuser/products`, () => {
    return HttpResponse.json([
      {
        id: 1,
        brand: "Test Brand",
        title: "Test Product",
        condition: "New",
        description: "A test product",
        price: 100,
        categoryId: 3,
        createdByAuth0Id: "auth0|testuser3",
        owner: {
          nickname: "testuser",
          name: "Test User",
          picture: "https://example.com/avatar.png",
          createdAt: "2025-11-24 18:33:11.363821",
        },
      },
    ])
  }),
]
