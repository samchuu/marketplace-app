import { Router } from "express"
import { getCategories, getCategory, getCategoryProducts } from "./categories.controller.ts"

const router: Router = Router()

router.get("/", getCategories)
router.get("/:id/products", getCategoryProducts)
router.get("/:id", getCategory)

export default router
