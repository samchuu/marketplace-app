import { useAuth0 } from "@auth0/auth0-react"
import LogoutButton from "./logout-button"
import SignUpButton from "./signup-button"
import LoginButton from "./login-button"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"

export default function AuthStatus() {
  const { user } = useAuth0()

  if (user)
    return (
      <>
        <LogoutButton />
        <Button>
          <Link to="/products/new">Add Product</Link>
        </Button>
      </>
    )

  return (
    <div className="flex gap-2 items-center">
      <SignUpButton />
      <LoginButton />
    </div>
  )
}
