import App from "./App"
import CategoryPage from "./pages/category-page"
import HomePage from "./pages/home-page"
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
      { path: "category/:categoryId", Component: CategoryPage },
      { path: "users/:nickname", Component: UserProfilePage },
      { path: "products/:productId", Component: ProductDetailPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]
