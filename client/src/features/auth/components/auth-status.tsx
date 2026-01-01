import { useAuth0 } from "@auth0/auth0-react"
import SignUpButton from "./signup-button"
import LoginButton from "./login-button"
import { Link } from "react-router"
import { Heart, Upload, Inbox } from "lucide-react"
import UserAvatar from "@/features/users/components/user-avatar"

export default function AuthStatus() {
  const { user } = useAuth0()

  if (user)
    return (
      <>
        <Link to="/messages" className="flex items-center gap-2 text-sm font-medium">
          <Inbox size={24} />
          Messages
        </Link>
        <Link to="/favorites" className="flex items-center gap-2 text-sm font-medium">
          <Heart size={24} />
          Favorites
        </Link>
        <UserAvatar />
        <Link
          to="/products/new"
          className="flex items-center gap-2 rounded-full px-6 py-2 bg-primary text-white font-medium text-sm hover:bg-primary/90"
        >
          Upload <Upload size={16} />
        </Link>
      </>
    )

  return (
    <div className="flex gap-2 items-center">
      <SignUpButton />
      <LoginButton />
    </div>
  )
}
