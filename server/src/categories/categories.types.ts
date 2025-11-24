export interface CategoryDB {
  id: number
  name: string
  parent_id: number | null
}

export interface Category {
  id: number
  name: string
  parentId: number | null
}
