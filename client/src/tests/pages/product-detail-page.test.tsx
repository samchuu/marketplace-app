import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"
import { http, HttpResponse } from "msw"
import { server } from "../mocks/node"
import { API_URL } from "@/config/config"

describe("Product detail page", () => {
  it("should render loading state", () => {
    renderWithProviders("/products/1")

    expect(screen.getByText(/loading product/i)).toBeInTheDocument()
  })

  it("should render breadcrumb and category products", async () => {
    renderWithProviders("/products/1")

    expect(await screen.findByTestId("breadcrumb-home")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-electronics")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-computers")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-laptops")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-last-item")).toBeInTheDocument()
  })

  it("should render error state for invalid product id", async () => {
    server.use(
      http.get(`${API_URL}/products/:id`, () => {
        return new HttpResponse(null, { status: 404 })
      })
    )

    renderWithProviders("/products/999")

    expect(await screen.findByText(/error/i)).toBeInTheDocument()
  })
})
