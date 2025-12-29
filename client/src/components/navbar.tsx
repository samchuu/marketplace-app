import AuthStatus from "../features/auth/components/auth-status"
import Logo from "./logo"
import MobileNav from "./mobile-nav"

export default function Navbar() {
  return (
    <header>
      <nav className="py-4">
        <div className="flex justify-between items-center">
          <Logo />
          <div className="md:hidden">
            <MobileNav />
          </div>
          <div className="hidden md:flex items-center gap-4">
            <AuthStatus />
          </div>
        </div>
      </nav>
    </header>
  )
}
