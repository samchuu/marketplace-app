import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { useGetCategories } from "@/features/categories/api/get-categories"
import { getCategoryPath } from "@/features/categories/utils/get-category-path"
import React from "react"
import { Link } from "react-router"
import BreadcrumbTrailSkeleton from "./breadcrumb-trail-skeleton"

interface BreadcrumbTrailProps {
  categoryId: number
  productTitle?: string
}

export default function BreadcrumbTrail({ categoryId, productTitle }: BreadcrumbTrailProps) {
  const { data: categories, isLoading, isError } = useGetCategories()
  const path = categories ? getCategoryPath(categories, categoryId) : []

  if (isLoading || !categories) return <BreadcrumbTrailSkeleton count={path.length} />
  if (isError) return <div>Error loading categories</div>

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/" data-testid="breadcrumb-home">
              Home
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {path.map((cat, index) => {
          const isLast = index === path.length - 1 && !productTitle

          return (
            <React.Fragment key={cat.id}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <span data-testid={`breadcrumb-${cat.slug}`}>{cat.name}</span>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link data-testid={`breadcrumb-${cat.slug}`} to={`/category/${cat.id}/${cat.slug}`}>
                      {cat.name}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          )
        })}
        {productTitle && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem data-testid={"breadcrumb-last-item"}>{productTitle}</BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
