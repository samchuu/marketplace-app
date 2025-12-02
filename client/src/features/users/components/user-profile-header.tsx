import { useAuth0 } from "@auth0/auth0-react"
import { BadgeCheckIcon } from "lucide-react"

export default function UserProfileHeader() {
  const { user } = useAuth0()
  if (!user) return null

  return (
    <div className="flex flex-col gap-4 md:flex-row md:gap-8">
      <img
        loading="lazy"
        src={user.picture}
        alt={user.name}
        className="rounded-full w-20 h-20 md:w-40 md:h-40"
        referrerPolicy="no-referrer"
      />
      <div>
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-2xl">{user.name}</h2>
          {user.email_verified && <BadgeCheckIcon />}
        </div>
        <p className="text-gray-500 text-sm max-w-xs mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium minus aliquam vero quia sunt ab tenetur adipisci.
        </p>
      </div>
    </div>
  )
}
