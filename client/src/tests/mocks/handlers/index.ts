import { handlers as categoryHandlers } from "./categories"
import { handlers as productHandlers } from "./products"
import { handlers as userHandlers } from "./users"
import { handlers as favoritesHandlers } from "./favorites"

export const handlers = [...categoryHandlers, ...productHandlers, ...userHandlers, ...favoritesHandlers]
