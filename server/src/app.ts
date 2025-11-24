import cors from "cors"
import express from "express"
import "./db/db.ts"
import productsRoutes from "./products/products.routes.ts"
import categoriesRoutes from "./categories/categories.routes.ts"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./docs/swagger.ts"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/products", productsRoutes)
app.use("/categories", categoriesRoutes)

if (process.env.NODE_ENV !== "production") {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))
}

export default app
