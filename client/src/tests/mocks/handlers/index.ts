import { handlers as categoryHandlers } from "./categories"
import { handlers as productHandlers } from "./products"
import { handlers as userHandlers } from "./users"

export const handlers = [...categoryHandlers, ...productHandlers, ...userHandlers]
