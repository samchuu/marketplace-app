import { Button } from "@/components/ui/button"
import { useAuth0 } from "@auth0/auth0-react"

export default function LogoutButton() {
  const { logout } = useAuth0()

  return (
    <Button variant={"secondary"} onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
      Log out
    </Button>
  )
}
