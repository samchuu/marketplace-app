import { screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { renderWithProviders } from "../test-providers"

describe("UserProfileProducts", () => {
  it("should render loading skeleton when products are loading", async () => {
    renderWithProviders("/users/testuser")

    expect(await screen.findByTestId("product-card-skeleton")).toBeInTheDocument()
  })

  it("should render user products", async () => {
    renderWithProviders("/users/testuser")

    expect(await screen.findByText("Test Product")).toBeInTheDocument()
    expect(await screen.findByText("€100")).toBeInTheDocument()
    expect(await screen.findByText("A test product")).toBeInTheDocument()
  })
})
