import ProductForm from "@/components/product-form"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type { ReactNode } from "react"
import { describe, expect, vi, it } from "vitest"

function renderForm(ui: ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

describe("ProductForm", () => {
  it("should render the form fields", async () => {
    renderForm(<ProductForm onSubmit={vi.fn()} />)

    const titleInput = screen.getByPlaceholderText(/title/i)
    const descriptionInput = screen.getByPlaceholderText(/description/i)
    const priceInput = screen.getByPlaceholderText(/price/i)
    const categoryDropdown = await screen.findByRole("button", { name: /select category/i })
    const submitButton = screen.getByRole("button", { name: /Submit/i })

    expect(titleInput).toBeInTheDocument()
    expect(descriptionInput).toBeInTheDocument()
    expect(priceInput).toBeInTheDocument()
    expect(categoryDropdown).toBeInTheDocument()
    expect(submitButton).toBeInTheDocument()
  })

  it("shows validation errors when submitting empty form", async () => {
    const user = userEvent.setup()

    renderForm(<ProductForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole("button", { name: /submit/i }))

    expect(await screen.findByText(/title must be at least 5 characters/i)).toBeInTheDocument()
    expect(screen.getByText(/description must be at least 20 characters/i)).toBeInTheDocument()
    expect(screen.getByText(/price is required/i)).toBeInTheDocument()
    expect(screen.getByText(/please select a category/i)).toBeInTheDocument()
  })

  it("should call onSubmit when adding a new product", async () => {
    const mockSubmit = vi.fn()
    renderForm(<ProductForm onSubmit={mockSubmit} />)

    const user = userEvent.setup()

    const file = new File(["dummy data"], "test.png", { type: "image/png" })

    const uploadInput = screen.getByLabelText("image-0")
    await user.upload(uploadInput, file)
    await user.type(screen.getByPlaceholderText(/brand/i), "Test Brand")
    await user.type(screen.getByPlaceholderText(/title/i), "Valid Product Title")

    const conditionDropdown = await screen.findByRole("button", { name: /select condition/i })
    conditionDropdown.focus()
    await user.keyboard("[ArrowDown]")
    await user.keyboard("[ArrowDown]")
    await user.keyboard("[Enter]")

    await user.type(screen.getByPlaceholderText(/description/i), "This is a valid description for testing.")
    await user.type(screen.getByPlaceholderText(/price/i), "120")

    const categoryDropdown = await screen.findByRole("button", { name: /select category/i })
    categoryDropdown.focus()

    await user.keyboard("[ArrowDown]")
    await user.keyboard("[ArrowDown]")
    await user.keyboard("[Enter]")
    await user.keyboard("[Enter]")

    await user.click(screen.getByRole("button", { name: /submit/i }))

    const submittedData = mockSubmit.mock.calls[0][0]

    expect(submittedData.brand).toBe("Test Brand")
    expect(submittedData.title).toBe("Valid Product Title")
    expect(submittedData.condition).toBe("New")
    expect(submittedData.description).toBe("This is a valid description for testing.")
    expect(submittedData.price).toBe(120)
    expect(submittedData.categoryId).toBe(9)
    expect(submittedData.imageKeys.length).toBe(1)
  })

  it("should call onSubmit when editing an existing product", async () => {
    const mockSubmit = vi.fn()
    const user = userEvent.setup()

    const existingProduct = {
      id: 1,
      imageKeys: ["key1.png"],
      brand: "Existing Brand",
      title: "Existing Product",
      condition: "Like New" as const,
      description: "This is an existing product description.",
      price: 99.99,
      categoryId: 2,
      createdAt: "2025-12-07T18:33:29.244Z",
      imageUrls: ["example.com/key1.png"],
      owner: {
        nickname: "testuser",
        name: "Test User",
        picture: "https://example.com/avatar.png",
        createdAt: "2025-12-07T18:33:29.244Z",
      },
      status: "available" as const,
    }

    renderForm(<ProductForm onSubmit={mockSubmit} product={existingProduct} />)

    expect(screen.getByDisplayValue("Existing Product")).toBeInTheDocument()
    expect(screen.getByDisplayValue("This is an existing product description.")).toBeInTheDocument()
    expect(screen.getByDisplayValue("99.99")).toBeInTheDocument()
    expect(await screen.findByRole("button", { name: /computers/i })).toBeInTheDocument()

    const titleInput = screen.getByPlaceholderText(/title/i)
    await user.clear(titleInput)
    await user.type(titleInput, "Updated Product Title")

    await user.click(screen.getByRole("button", { name: /submit/i }))

    expect(mockSubmit).toHaveBeenCalledTimes(1)
    const submittedData = mockSubmit.mock.calls[0][0]
    expect(submittedData.title).toBe("Updated Product Title")
  })
})
