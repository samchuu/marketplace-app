import SearchBar from "@/components/search-bar"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi, beforeEach } from "vitest"

const mockNavigate = vi.fn()
vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router")
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

beforeEach(() => {
  mockNavigate.mockClear()
})

describe("SearchBar", () => {
  it("should render search input", async () => {
    render(<SearchBar />)

    expect(screen.getByPlaceholderText(/Search for items/i)).toBeInTheDocument()
  })

  it("should call navigate on search submit", async () => {
    const user = userEvent.setup()

    render(<SearchBar />)

    const input = screen.getByPlaceholderText(/Search for items/i)

    await user.type(input, "Test Product")
    await user.keyboard("{Enter}")

    expect(mockNavigate).toHaveBeenCalledWith("/search?q=Test%20Product")
  })

  it("should not call navigate when input is empty", async () => {
    const user = userEvent.setup()

    render(<SearchBar />)

    const input = screen.getByPlaceholderText(/search for items/i)
    await user.type(input, "   ")
    await user.keyboard("{Enter}")

    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
