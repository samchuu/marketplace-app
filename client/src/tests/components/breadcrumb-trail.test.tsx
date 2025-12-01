import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"

describe("BreadcrumbTrail", () => {
  it("should render home and the correct breadcrumb path based on categoryId", async () => {
    renderWithProviders("/category/3/laptops")

    const home = await screen.findByRole("link", { name: /home/i })
    const electronics = await screen.findByRole("link", { name: /electronics/i })
    const computers = await screen.findByRole("link", { name: /computers/i })
    const lastCategory = await screen.findByText(/laptops/i)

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

    expect(await screen.findByRole("link", { name: /home/i })).toBeInTheDocument()
    expect(await screen.findByRole("link", { name: /electronics/i })).toBeInTheDocument()
    expect(await screen.findByRole("link", { name: /computers/i })).toBeInTheDocument()
    expect(await screen.findByRole("link", { name: /laptops/i })).toBeInTheDocument()
    expect(await screen.findByText(/Apple laptop with M1 chip/i)).toBeInTheDocument()
  })
})
