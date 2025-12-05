import type { Category } from "../types/category"

export const buildCategoryMap = (categories: Category[]) => {
  const map = new Map<number | null, Category[]>()
  categories.forEach((cat) => {
    const parent = cat.parentId ?? null
    if (!map.has(parent)) map.set(parent, [])
    map.get(parent)?.push(cat)
  })
  return map
}
