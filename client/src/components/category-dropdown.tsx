import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useGetCategories } from "@/features/categories/api/get-categories"
import { buildCategoryMap } from "@/features/categories/utils/build-category-map"
import type { ProductFormData } from "@/features/products/schema/product-schema"
import { Controller, type Control } from "react-hook-form"
import { Field, FieldError, FieldLabel } from "./ui/field"

interface CategoryDropdownProps {
  control: Control<ProductFormData>
}

export function CategoryDropdown({ control }: CategoryDropdownProps) {
  const { data: categories, isLoading, isError } = useGetCategories()

  if (isLoading) {
    return (
      <div className="space-y-2">
        <div className="h-4 w-32 bg-muted animate-pulse rounded" />
        <div className="h-10 w-full bg-muted animate-pulse rounded-md" />
      </div>
    )
  }

  if (isError) return <div className="text-red-500">Error loading categories</div>
  if (!categories) return null

  const renderSubmenu = (parentId: number | null, field: any) => {
    const categoryMap = buildCategoryMap(categories)
    const children = categoryMap.get(parentId) || []

    return children.map((cat) => {
      const subChildren = categoryMap.get(cat.id)
      if (subChildren?.length) {
        return (
          <DropdownMenuSub key={cat.id}>
            <DropdownMenuSubTrigger>{cat.name}</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>{renderSubmenu(cat.id, field)}</DropdownMenuSubContent>
          </DropdownMenuSub>
        )
      } else {
        return (
          <DropdownMenuItem key={cat.id} onSelect={() => field.onChange(cat.id)}>
            {cat.name}
          </DropdownMenuItem>
        )
      }
    })
  }

  return (
    <Controller
      name="categoryId"
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor="categoryId">Choose a category</FieldLabel>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full text-left justify-start cursor-pointer font-normal pl-3 text-[#737373]">
                {categories.find((c) => c.id === field.value)?.name || "Select category"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={0}>
              {renderSubmenu(null, field)}
            </DropdownMenuContent>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </DropdownMenu>
        </Field>
      )}
    />
  )
}
