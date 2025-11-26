import AuthStatus from "../features/auth/components/auth-status"
import Logo from "./logo"

export default function Navbar() {
  return (
    <header>
      <nav className="pt-4">
        <div className="flex justify-between">
          <Logo />
          <AuthStatus />
        </div>
      </nav>
    </header>
  )
}
