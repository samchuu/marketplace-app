import "@testing-library/jest-dom/vitest"
import { server } from "./mocks/node"
import { beforeAll, afterEach, afterAll, vi } from "vitest"

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

// Mock Auth0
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
        sub: "auth0|testuser1",
      },
      isLoading: false,
      getAccessTokenSilently: vi.fn().mockResolvedValue("mock-token"),
      loginWithRedirect: vi.fn(),
      logout: vi.fn(),
    })),
  }
})

vi.mock("date-fns", () => ({
  formatDistanceToNow: () => "2 days ago",
}))

vi.mock("browser-image-compression", () => ({
  default: (file: File) => Promise.resolve(file),
}))
