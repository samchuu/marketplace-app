import { screen, waitForElementToBeRemoved } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"
import { http, HttpResponse } from "msw"
import { server } from "../mocks/node"
import { API_URL } from "@/config/config"

describe("Category page", () => {
  it("should render loading state", () => {
    renderWithProviders("/category/1/electronics")

    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it("should render breadcrumb and category products", async () => {
    renderWithProviders("/category/1/electronics")

    await waitForElementToBeRemoved(() => screen.getByText(/loading/i))

    expect(screen.getByText(/home/i)).toBeInTheDocument()
    expect(screen.getByText(/electronics/i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /macbook pro 2021/i })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /dell xps 13/i })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /iphone 14/i })).toBeInTheDocument()
  })

  it("should render error state for invalid category", async () => {
    server.use(
      http.get(`${API_URL}/categories/:id/products`, () => {
        return new HttpResponse(null, { status: 404 })
      })
    )

    renderWithProviders("/category/999/error")

    expect(await screen.findByText(/error/i)).toBeInTheDocument()
  })

  it("should render not found page for invalid category id", async () => {
    server.use(
      http.get(`${API_URL}/categories/:id/products`, () => {
        return new HttpResponse(null, { status: 404 })
      })
    )

    renderWithProviders("/category/abc-123/error")

    expect(await screen.findByText(/The page you're looking for doesn't exist/i)).toBeInTheDocument()
  })
})
