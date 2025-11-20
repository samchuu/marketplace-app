import cors from "cors"
import express from "express"
import "./db/db.ts"
import productsRoutes from "./products/products.routes.ts"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./docs/swagger.ts"

const app = express()

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use(express.json())
app.use(cors())

app.use("/products", productsRoutes)

export default app
