import { API_URL } from "@/config/config"
import { http, HttpResponse } from "msw"

export const handlers = [
  http.get(`${API_URL}/categories`, () => {
    return HttpResponse.json([
      { id: 1, name: "Electronics", parentId: null, slug: "electronics" },
      { id: 2, name: "Computers", parentId: 1, slug: "computers" },
      { id: 3, name: "Laptops", parentId: 2, slug: "laptops" },
    ])
  }),

  http.get(`${API_URL}/categories/:id/products`, () => {
    return HttpResponse.json([
      {
        id: 1,
        title: "MacBook Pro 2021",
        description: "Apple laptop with M1 chip",
        price: "1200",
        categoryId: 3,
        createdByAuth0Id: "auth0|testuser1",
      },
      {
        id: 2,
        title: "Dell XPS 13",
        description: "Compact Windows laptop",
        price: "950",
        categoryId: 3,
        createdByAuth0Id: "auth0|testuser1",
      },
      {
        id: 3,
        title: "iPhone 14",
        description: "Latest Apple iPhone",
        price: "999",
        categoryId: 6,
        createdByAuth0Id: "auth0|testuser1",
      },
    ])
  }),

  http.get(`${API_URL}/products/1`, () => {
    return HttpResponse.json({
      id: 1,
      title: "MacBook Pro 2021",
      description: "Apple laptop with M1 chip",
      price: "1200",
      categoryId: 3,
      createdByAuth0Id: "auth0|testuser1",
    })
  }),
]
