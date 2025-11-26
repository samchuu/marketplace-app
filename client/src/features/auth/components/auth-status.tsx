import { useAuth0 } from "@auth0/auth0-react"
import LogoutButton from "./logout-button"
import SignUpButton from "./signup-button"
import LoginButton from "./login-button"

export default function AuthStatus() {
  const { user } = useAuth0()

  if (user) return <LogoutButton />

  return (
    <div className="flex gap-2 items-center">
      <SignUpButton />
      <LoginButton />
    </div>
  )
}
