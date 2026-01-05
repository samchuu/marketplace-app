import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"

describe("ProductInfo", () => {
  it("should render Edit and Delete buttons when user is owner", async () => {
    renderWithProviders("/products/1")

    const deleteBtn = await screen.findByRole("button", { name: /delete/i })
    const editBtn = await screen.findByRole("button", { name: /edit/i })

    expect(deleteBtn).toBeInTheDocument()
    expect(editBtn).toBeInTheDocument()
  })
})
