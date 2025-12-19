import ProductInfo from "@/features/products/components/product-info"
import { render, screen } from "@testing-library/react"
import { it, describe, expect, vi } from "vitest"
import { renderWithProviders } from "../test-providers"
import type { Product } from "@/features/products/types/product"
import { MemoryRouter } from "react-router"
import userEvent from "@testing-library/user-event"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

describe("ProductInfo", () => {
  it("should render Edit and Delete buttons when user is owner", async () => {
    renderWithProviders("/products/1")

    const deleteBtn = await screen.findByRole("button", { name: /delete/i })
    const editBtn = await screen.findByRole("button", { name: /edit/i })

    expect(deleteBtn).toBeInTheDocument()
    expect(editBtn).toBeInTheDocument()
  })

  it("should call onDelete when delete button is clicked", async () => {
    const onDelete = vi.fn()
    const product: Product = {
      id: 1,
      brand: "Test Brand",
      title: "Test Product",
      condition: "Like New",
      description: "Test description",
      price: 49,
      categoryId: 2,
      createdAt: "2025-12-09T08:33:29.244Z",
      createdByAuth0Id: "auth0|testuser1",
      imageKeys: ["key1.png"],
      owner: {
        nickname: "testuser",
        name: "Test User",
        picture: "https://example.com/avatar.png",
        createdAt: "2025-12-09T08:33:29.244Z",
      },
    }
    const user = userEvent.setup()
    const queryClient = new QueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <ProductInfo product={product} onDelete={onDelete} />
        </MemoryRouter>
      </QueryClientProvider>
    )

    const deleteBtn = await screen.findByRole("button", { name: /delete/i })
    await user.click(deleteBtn)

    const confirmBtn = await screen.findByRole("button", { name: /continue/i })
    await user.click(confirmBtn)

    expect(onDelete).toHaveBeenCalledTimes(1)
  })
})
