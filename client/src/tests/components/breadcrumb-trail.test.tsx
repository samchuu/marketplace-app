import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"

describe("BreadcrumbTrail", () => {
  it("should render home and the correct breadcrumb path based on categoryId", async () => {
    renderWithProviders("/category/3/laptops")

    const home = await screen.findByTestId("breadcrumb-home")
    const electronics = await screen.findByTestId("breadcrumb-electronics")
    const computers = await screen.findByTestId("breadcrumb-computers")
    const lastCategory = await screen.findByTestId("breadcrumb-laptops")

    expect(home).toBeInTheDocument()
    expect(electronics).toBeInTheDocument()
    expect(electronics).toHaveAttribute("href", "/category/1/electronics")
    expect(computers).toBeInTheDocument()
    expect(computers).toHaveAttribute("href", "/category/2/computers")
    expect(lastCategory).toBeInTheDocument()
    expect(lastCategory.tagName).toBe("SPAN")
  })

  it("should show productTitle when provided", async () => {
    renderWithProviders("/products/1")

    expect(await screen.findByTestId("breadcrumb-home")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-electronics")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-computers")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-laptops")).toBeInTheDocument()
    expect(await screen.findByTestId("breadcrumb-last-item")).toBeInTheDocument()
  })
})
