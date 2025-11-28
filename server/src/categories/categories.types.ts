export interface CategoryDB {
  id: number
  name: string
  parent_id: number | null
  slug: string
}

export interface Category {
  id: number
  name: string
  parentId: number | null
  slug: string
}
