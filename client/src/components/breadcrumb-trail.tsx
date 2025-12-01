import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import type { Category } from "@/features/categories/types/category"
import { getCategoryPath } from "@/features/categories/utils/get-category-path"
import React from "react"
import { Link } from "react-router"

interface BreadcrumbTrailProps {
  categories: Category[]
  categoryId: number
  productTitle?: string
}

export default function BreadcrumbTrail({ categories, categoryId, productTitle }: BreadcrumbTrailProps) {
  const path = getCategoryPath(categories, categoryId)

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {path.map((cat, index) => {
          const isLast = index === path.length - 1 && !productTitle

          return (
            <React.Fragment key={cat.id}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <span>{cat.name}</span>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={`/category/${cat.id}/${cat.slug}`}>{cat.name}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          )
        })}
        {productTitle && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>{productTitle}</BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
