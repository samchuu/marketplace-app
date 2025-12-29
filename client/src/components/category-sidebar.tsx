import type { Category } from "@/features/categories/types/category"
import { Link } from "react-router"
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub } from "./ui/sidebar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"
import { SheetClose } from "./ui/sheet"

export default function CategorySidebar({
  parentId,
  categoryMap,
}: {
  parentId: number | null
  categoryMap: Map<number | null, Category[]>
}) {
  const categories = categoryMap.get(parentId) ?? []

  return (
    <>
      {categories.map((category) => {
        const hasChildren = (categoryMap.get(category.id)?.length ?? 0) > 0

        if (!hasChildren) {
          return (
            <SidebarMenuItem key={category.id} className="list-none">
              <SidebarMenuButton asChild className="cursor-pointer">
                <SheetClose asChild>
                  <Link to={`/category/${category.id}/${category.slug}`}>{category.name}</Link>
                </SheetClose>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        }

        return (
          <Collapsible key={category.id} className="group/collapsible">
            <SidebarMenuItem className="list-none">
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="cursor-pointer">{category.name}</SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <CategorySidebar parentId={category.id} categoryMap={categoryMap} />
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        )
      })}
    </>
  )
}
