import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getUserPrivateProfile, getUserProducts, getUserPublicProfile, syncUser } from "./users.controller.ts"

const router: Router = Router()

router.post("/sync", syncUser)
router.get("/me", validateAccessToken, getUserPrivateProfile)
router.get("/:nickname", getUserPublicProfile)
router.get("/:nickname/products", getUserProducts)

export default router
