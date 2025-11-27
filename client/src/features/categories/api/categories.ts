import { api } from "@/lib/api-client"
import type { Category } from "../types/category"

export const getCategories = () => api.get<Category[]>("/categories").then((res) => res.data)
