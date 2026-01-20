import cors from "cors"
import express from "express"
import "./db/db.ts"
import productsRoutes from "./products/products.routes.ts"
import categoriesRoutes from "./categories/categories.routes.ts"
import usersRoutes from "./users/users.routes.ts"
import favoritesRoutes from "./favorites/favorites.routes.ts"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./docs/swagger.ts"
import { notFoundHandler } from "./middleware/not-found.middleware.ts"
import { errorHandler } from "./middleware/error.middleware.ts"
import conversationsRoutes from "./conversations/conversations.routes.ts"
import messagesRoutes from "./messages/messages.routes.ts"
import healthRoutes from "./health/health.routes.ts"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/health", healthRoutes)

app.use("/products", productsRoutes)
app.use("/categories", categoriesRoutes)
app.use("/users", usersRoutes)
app.use("/favorites", favoritesRoutes)
app.use("/conversations", conversationsRoutes)
app.use("/conversations/:id/messages", messagesRoutes)

if (process.env.NODE_ENV !== "production") {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))
}

app.use(errorHandler)
app.use(notFoundHandler)

export default app
