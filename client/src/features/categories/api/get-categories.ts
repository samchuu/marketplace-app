import { useQuery } from "@tanstack/react-query"
import { getCategories } from "./categories"

export function useGetCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  })
}
