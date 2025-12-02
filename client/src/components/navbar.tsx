import UserAvatar from "@/features/users/components/user-avatar"
import AuthStatus from "../features/auth/components/auth-status"
import Logo from "./logo"

export default function Navbar() {
  return (
    <header>
      <nav className="py-4">
        <div className="flex justify-between items-center">
          <Logo />
          <div className="flex items-center gap-4">
            <UserAvatar />
            <AuthStatus />
          </div>
        </div>
      </nav>
    </header>
  )
}
