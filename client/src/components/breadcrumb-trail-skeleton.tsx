import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import React from "react"

export default function BreadcrumbTrailSkeleton({ count = 2 }) {
  return (
    <Breadcrumb>
      <BreadcrumbList className="flex items-center gap-2">
        <BreadcrumbItem>
          <div className="h-4 w-12 bg-muted rounded" />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {Array.from({ length: count }).map((_, i) => (
          <React.Fragment key={i}>
            <BreadcrumbItem>
              <div className="h-4 w-16 bg-muted rounded" />
            </BreadcrumbItem>
            {i < count - 1 && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
