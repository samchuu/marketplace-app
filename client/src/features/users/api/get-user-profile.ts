import { useQuery } from "@tanstack/react-query"
import { getUserProfile } from "./users"
import type { User } from "@auth0/auth0-react"

export function useGetUserProfile(nickname: string | undefined) {
  return useQuery<User>({
    queryKey: ["user profile", nickname],
    queryFn: () => getUserProfile(nickname),
    enabled: !!nickname,
  })
}
