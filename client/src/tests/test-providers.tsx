import { routes } from "@/routes"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render } from "@testing-library/react"
import { createMemoryRouter, RouterProvider } from "react-router"

export function renderWithProviders(route = "/") {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })

  const router = createMemoryRouter(routes, { initialEntries: [route] })

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
