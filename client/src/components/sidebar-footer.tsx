import { ChevronsUpDown, CircleUser, Dot, Heart, Inbox, LogOut, Upload } from "lucide-react"
import { SheetClose } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"
import { useAuth0 } from "@auth0/auth0-react"
import { Link } from "react-router"
import LogoutButton from "@/features/auth/components/logout-button"

interface MobileNavFooterProps {
  hasUnreadMessages: boolean
}

export default function MobileNavFooter({ hasUnreadMessages }: MobileNavFooterProps) {
  const { isMobile } = useSidebar()
  const { user } = useAuth0()
  if (!user) return

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground cursor-pointer"
            >
              <img src={user.picture} alt="picture" className="rounded-full w-8 h-8 bg-red-300" referrerPolicy="no-referrer" />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg mt-auto"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <SheetClose asChild>
                <Link to={`/users/${user.nickname}`}>
                  <DropdownMenuItem className="cursor-pointer">
                    <CircleUser />
                    User Profile
                  </DropdownMenuItem>
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link to={"/products/new"}>
                  <DropdownMenuItem className="cursor-pointer">
                    <Upload />
                    Upload Product
                  </DropdownMenuItem>
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link to={"/favorites"}>
                  <DropdownMenuItem className="cursor-pointer">
                    <Heart />
                    Favorites
                  </DropdownMenuItem>
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link to={"/messages"} className="relative">
                  <DropdownMenuItem className="cursor-pointer">
                    <Inbox />
                    Messages
                  </DropdownMenuItem>
                  {hasUnreadMessages && <Dot size={30} className="text-red-500 absolute -top-1 left-1.5" />}
                </Link>
              </SheetClose>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <LogOut />
              <LogoutButton />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
