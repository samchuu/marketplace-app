import AuthStatus from "../features/auth/components/auth-status"
import Logo from "./logo"

export default function Navbar() {
  return (
    <header>
      <nav className="py-4">
        <div className="flex justify-between items-center">
          <Logo />
          <AuthStatus />
        </div>
      </nav>
    </header>
  )
}
