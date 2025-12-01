import { screen, waitForElementToBeRemoved } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"
import { http, HttpResponse } from "msw"
import { server } from "../mocks/node"
import { API_URL } from "@/config/config"

describe("Product detail page", () => {
  it("should render loading state", () => {
    renderWithProviders("/products/1")

    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it("should render breadcrumb and category products", async () => {
    renderWithProviders("/products/1")

    await waitForElementToBeRemoved(() => screen.getByText(/loading/i))

    expect(screen.getByText(/home/i)).toBeInTheDocument()
    expect(screen.getByText(/electronics/i)).toBeInTheDocument()
    expect(screen.getByText(/computers/i)).toBeInTheDocument()
    expect(screen.getByText(/laptops/i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /macbook pro 2021/i })).toBeInTheDocument()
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
