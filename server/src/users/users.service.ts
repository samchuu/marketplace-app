import { pool } from "../db/db.ts"
import { type User, type UserDB, mapUser } from "./users.types.ts"

export async function findUserByAuth0Id(auth0Id: string): Promise<User | null> {
  const result = await pool.query("SELECT * FROM users WHERE auth0_id=$1", [auth0Id])

  return result.rows[0] ? mapUser(result.rows[0]) : null
}

export async function findUserByNickname(nickname: string): Promise<User | null> {
  const result = await pool.query<UserDB>("SELECT * FROM users WHERE nickname=$1", [nickname])
  return result.rows[0] ? mapUser(result.rows[0]) : null
}

export async function createUser(data: Omit<User, "id" | "createdAt">): Promise<User> {
  const { auth0_id, name, nickname, email, picture } = data

  const result = await pool.query<UserDB>(
    `INSERT INTO users (auth0_id, name, nickname, email, picture)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [auth0_id, name, nickname, email, picture],
  )

  return mapUser(result.rows[0])
}

export async function updateUser(auth0Id: string, data: Partial<Omit<User, "id" | "auth0_id" | "createdAt">>): Promise<User> {
  const { name, nickname, email, picture } = data

  const result = await pool.query<UserDB>(
    `UPDATE users SET name=$1, nickname=$2, email=$3, picture=$4
     WHERE auth0_id=$5 RETURNING *`,
    [name, nickname, email, picture, auth0Id],
  )

  return mapUser(result.rows[0])
}
