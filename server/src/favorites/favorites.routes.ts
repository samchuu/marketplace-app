import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { addFavorite, getFavorites, deleteFavorite } from "./favorites.controller.ts"

const router: Router = Router()

router.get("/", validateAccessToken, getFavorites)
router.post("/:productId", validateAccessToken, addFavorite)
router.delete("/:productId", validateAccessToken, deleteFavorite)

export default router
