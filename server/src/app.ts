import cors from "cors"
import express from "express"
import "./db/db.ts"
import productsRoutes from "./products/products.routes.ts"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/products", productsRoutes)

export default app
