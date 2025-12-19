import { API_URL } from "@/config/config"
import { http, HttpResponse } from "msw"

let favoriteIds = new Set<number>()

export const handlers = [
  http.get(`${API_URL}/favorites`, () => {
    return HttpResponse.json(Array.from(favoriteIds).map((id) => ({ id })))
  }),

  http.post(`${API_URL}/favorites/:productId`, ({ params }) => {
    favoriteIds.add(Number(params.productId))
    return HttpResponse.json({ message: "Product added to favorites" }, { status: 201 })
  }),

  http.delete(`${API_URL}/favorites/:productId`, ({ params }) => {
    favoriteIds.delete(Number(params.productId))
    return new HttpResponse(null, { status: 204 })
  }),
]
