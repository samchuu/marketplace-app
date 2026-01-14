import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import AuthStatus from "@/features/auth/components/auth-status"
import { useAuth0 } from "@auth0/auth0-react"
import { GalleryVerticalEnd, Menu } from "lucide-react"
import { useGetCategories } from "@/features/categories/api/get-categories"
import { buildCategoryMap } from "@/features/categories/utils/build-category-map"
import CategorySidebar from "./category-sidebar"
import { Separator } from "./ui/separator"
import { SidebarProvider } from "./ui/sidebar"
import MobileNavFooter from "./sidebar-footer"

interface MobileNavProps {
  hasUnreadMessages: boolean
}

export default function MobileNav({ hasUnreadMessages }: MobileNavProps) {
  const { data: categories, isLoading, isError } = useGetCategories()

  const { user } = useAuth0()

  if (isLoading || isError || !categories) return null

  const categoryMap = buildCategoryMap(categories)
  return (
    <Sheet>
      <SheetTrigger asChild>
        <div className="flex items-center gap-2 font-semibold cursor-pointer">
          <Menu className="size-7 lg:size-5" />
          <span className="text-sm hidden lg:block font-medium">Categories</span>
        </div>
      </SheetTrigger>
      <SheetContent side="left" className="lg:hidden overflow-y-auto scroll-smooth h-full">
        <SheetHeader>
          <SheetTitle>
            <div className="flex flex-row gap-2 items-center">
              <GalleryVerticalEnd className="size-4" />
              <span className="font-semibold">Lorem Ipsum</span>
            </div>
          </SheetTitle>
          <Separator className="my-2" />
          <SheetDescription className="text-black font-bold">All Categories</SheetDescription>
          <SidebarProvider className="flex flex-col gap-2 min-h-full">
            <CategorySidebar parentId={null} categoryMap={categoryMap} />
          </SidebarProvider>
        </SheetHeader>
        <SheetFooter className="lg:hidden">
          {user ? (
            <SidebarProvider className="mt-auto flex flex-col gap-2 min-h-0">
              {<MobileNavFooter hasUnreadMessages={hasUnreadMessages} />}
            </SidebarProvider>
          ) : (
            <AuthStatus hasUnreadMessages={hasUnreadMessages} />
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
