import { useAuth0 } from "@auth0/auth0-react"

export default function LogoutButton() {
  const { logout } = useAuth0()

  return (
    <button className="cursor-pointer" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
      Log out
    </button>
  )
}
