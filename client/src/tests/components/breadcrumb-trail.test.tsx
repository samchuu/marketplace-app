import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { MemoryRouter } from "react-router"

describe("BreadcrumbTrail", () => {
  const categories = [
    {
      id: 1,
      name: "Electronics",
      parentId: null,
      slug: "electronics",
    },
    {
      id: 2,
      name: "Computers",
      parentId: 1,
      slug: "computers",
    },
    {
      id: 3,
      name: "Laptops",
      parentId: 2,
      slug: "laptops",
    },
  ]

  it("should render home and the correct breadcrumb path based on categoryId", () => {
    render(
      <MemoryRouter>
        <BreadcrumbTrail categories={categories} categoryId={3} />
      </MemoryRouter>
    )

    const home = screen.getByRole("link", { name: /home/i })
    const electronics = screen.getByRole("link", { name: /electronics/i })
    const computers = screen.getByRole("link", { name: /computers/i })
    const lastCategory = screen.getByText(/laptops/i)

    expect(home).toBeInTheDocument()

    expect(electronics).toBeInTheDocument()
    expect(electronics).toHaveAttribute("href", "/category/1/electronics")

    expect(computers).toBeInTheDocument()
    expect(computers).toHaveAttribute("href", "/category/2/computers")

    expect(lastCategory).toBeInTheDocument()
    expect(lastCategory.tagName).toBe("SPAN")
  })

  it("should show productTitle when provided", () => {
    render(
      <MemoryRouter>
        <BreadcrumbTrail categories={categories} categoryId={3} productTitle="MacBook Pro 2021" />
      </MemoryRouter>
    )

    expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /electronics/i })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /computers/i })).toBeInTheDocument()
    expect(screen.getByText(/laptops/i)).toBeInTheDocument()
    expect(screen.getByText(/MacBook Pro 2021/i)).toBeInTheDocument()
  })
})
