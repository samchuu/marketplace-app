import { Router } from "express"
import { getCategories, getCategory, getCategoryProducts } from "./categories.controller.ts"

const router: Router = Router()

router.get("/", getCategories)
router.get("/:id", getCategory)
router.get("/:id/products", getCategoryProducts)

export default router
