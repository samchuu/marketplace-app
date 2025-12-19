import App from "./App"
import { AuthenticationGuard } from "./features/auth/components/authentication-guard"
import CategoryPage from "./pages/category-page"
import EditProductPage from "./pages/edit-product-page"
import FavoritesPage from "./pages/favorites-page"
import HomePage from "./pages/home-page"
import NewProductPage from "./pages/new-product-page"
import NotFoundPage from "./pages/not-found-page"
import ProductDetailPage from "./pages/product-detail-page"
import SearchPage from "./pages/search-page"
import UserProfilePage from "./pages/user-profile-page"

export const routes = [
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: HomePage },
      { path: "search", Component: SearchPage },
      { path: "favorites", Component: FavoritesPage },
      { path: "category/:id/:slug", Component: CategoryPage },
      { path: "users/:nickname", Component: UserProfilePage },
      { path: "products/:id", Component: ProductDetailPage },
      { path: "products/new", Component: () => <AuthenticationGuard component={NewProductPage} /> },
      { path: "products/:id/edit", Component: () => <AuthenticationGuard component={EditProductPage} /> },
      { path: "*", Component: NotFoundPage },
    ],
  },
]
