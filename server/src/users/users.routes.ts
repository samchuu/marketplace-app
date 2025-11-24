import { Router } from "express"
import { validateAccessToken } from "../middleware/auth0.middleware.ts"
import { getMe, getUserPublicProfile, syncUser } from "./users.controller.ts"

const router: Router = Router()

router.get("/me", validateAccessToken, getMe)
router.get("/:nickname", getUserPublicProfile)
router.post("/sync", syncUser)

export default router
