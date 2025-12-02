import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { renderWithProviders } from "../test-providers"

describe("UserProfileHeader", () => {
  it("should render user info correctly", async () => {
    renderWithProviders("/users/testuser")

    expect(await screen.findByText("Test User")).toBeInTheDocument()
    expect(await screen.findByTestId("profile-avatar")).toHaveAttribute("src", "https://example.com/avatar.png")
    expect(await screen.findByText(/Lorem ipsum dolor sit amet consectetur adipisicing elit/i)).toBeInTheDocument()
  })
})
