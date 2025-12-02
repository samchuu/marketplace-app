import { useAuth0 } from "@auth0/auth0-react"
import { Link } from "react-router"

export default function UserAvatar() {
  const { user } = useAuth0()
  if (!user) return

  return (
    <Link to={`/users/${user.nickname}`}>
      <img src={user.picture} alt={user.name} className="rounded-full w-8 h-8 cursor-pointer" referrerPolicy="no-referrer" />
    </Link>
  )
}
