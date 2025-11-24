export interface UserDB {
  id: number
  auth0_id: string
  name: string
  nickname: string
  email: string
  picture: string
  created_at: string
}

export interface User {
  id: number
  auth0_id: string
  name: string
  nickname: string
  email: string
  picture: string
  createdAt: string
}

export function mapUser(row: UserDB): User {
  return {
    id: row.id,
    auth0_id: row.auth0_id,
    name: row.name,
    nickname: row.nickname,
    email: row.email,
    picture: row.picture,
    createdAt: row.created_at,
  }
}
