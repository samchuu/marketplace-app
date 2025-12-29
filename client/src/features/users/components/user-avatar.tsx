import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { useAuth0 } from "@auth0/auth0-react"
import { Link } from "react-router"

import { LogOut, CircleUser, ChevronDown } from "lucide-react"
import LogoutButton from "@/features/auth/components/logout-button"

export default function UserAvatar() {
  const { user } = useAuth0()
  if (!user) return

  return (
    <Menubar className="border-0 shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="cursor-pointer p-0 focus:bg-transparent data-[state=open]:bg-transparent flex items-center gap-1">
          <img src={user.picture} alt="picture" className="rounded-full w-8 h-8 cursor-pointer" referrerPolicy="no-referrer" />
          <ChevronDown size={20} />
        </MenubarTrigger>
        <MenubarContent>
          <Link to={`/users/${user.nickname}`}>
            <MenubarItem className="cursor-pointer">
              User Profile
              <MenubarShortcut>
                <CircleUser />
              </MenubarShortcut>
            </MenubarItem>
          </Link>
          <MenubarSeparator />
          <MenubarItem className="cursor-pointer">
            <LogoutButton />
            <MenubarShortcut>
              <LogOut />
            </MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
