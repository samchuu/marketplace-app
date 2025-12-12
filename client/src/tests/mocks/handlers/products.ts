import { API_URL } from "@/config/config"
import { http, HttpResponse } from "msw"

export const handlers = [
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
  http.post(`${API_URL}/products/images`, async () => {
    // Return mocked pre-signed URLs + keys
    return HttpResponse.json([
      {
        uploadUrl: "https://example-s3.com/mock-upload-url",
        key: "mock-image-key.png",
      },
    ])
  }),
  http.put("https://example-s3.com/mock-upload-url", async () => {
    return new HttpResponse(null, { status: 200 })
  }),
]
