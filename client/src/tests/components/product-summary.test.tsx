import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { renderWithProviders } from "../test-providers"

// Mock Auth0 - make sure user doesn't own the product
vi.mock("@auth0/auth0-react", async () => {
  const actual = await vi.importActual("@auth0/auth0-react")
  return {
    ...actual,
    useAuth0: vi.fn(() => ({
      isAuthenticated: true,
      user: {
        name: "Test User",
        email: "test@example.com",
        nickname: "testuser",
        picture: "https://example.com/avatar.png",
        sub: "auth0|testuser2",
      },
      isLoading: false,
      getAccessTokenSilently: vi.fn().mockResolvedValue("mock-token"),
      loginWithRedirect: vi.fn(),
      logout: vi.fn(),
    })),
  }
})

describe("ProductSummary", () => {
  it("should toggle heart when clicked", async () => {
    renderWithProviders("/products/1")

    const user = userEvent.setup()
    const heart = await screen.findByLabelText("favorite icon")

    expect(heart).toBeInTheDocument()
    expect(heart).toHaveClass("fill-none")

    await user.click(heart)

    await waitFor(() => {
      expect(heart).toHaveClass("fill-red-500 stroke-red-500")
    })

    await user.click(heart)

    await waitFor(() => {
      expect(heart).toHaveClass("fill-none stroke-gray-400")
    })
  })
})
