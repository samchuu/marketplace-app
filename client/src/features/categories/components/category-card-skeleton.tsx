import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonCard() {
  return (
    <div className="rounded-lg">
      <Skeleton className="h-48 sm:h-64 lg:h-80 w-full" />
    </div>
  )
}
