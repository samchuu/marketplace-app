import type { Category } from "../types/category"

export function getCategoryPath(categories: Category[], categoryId: number): Category[] {
  // Build object as a hash map: key = id, value = category
  const categoryMap: { [key: number]: Category } = {}
  categories.forEach((cat) => {
    categoryMap[cat.id] = cat
  })

  const path: Category[] = []
  let current = categoryMap[categoryId]

  while (current) {
    path.unshift(current)
    if (current.parentId === null) break
    current = categoryMap[current.parentId]
  }

  return path
}
