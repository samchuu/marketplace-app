import ProductInfo from "@/features/products/components/product-info"
import { render, screen } from "@testing-library/react"
import { it, describe, expect, vi } from "vitest"
import { renderWithProviders } from "../test-providers"
import type { Product } from "@/features/products/types/product"
import { MemoryRouter } from "react-router"
import userEvent from "@testing-library/user-event"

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
      title: "Test Product",
      description: "Test description",
      price: 49,
      categoryId: 2,
      createdAt: "2025-12-09T08:33:29.244Z",
      imageKeys: ["key1.png"],
    }
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <ProductInfo product={product} onDelete={onDelete} />
      </MemoryRouter>
    )

    const deleteBtn = await screen.findByRole("button", { name: /delete product/i })
    await user.click(deleteBtn)

    expect(onDelete).toBeCalledTimes(1)
  })
})
