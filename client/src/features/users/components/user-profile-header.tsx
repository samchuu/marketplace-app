import { useParams } from "react-router"
import { useGetUserProfile } from "../api/get-user-profile"

export default function UserProfileHeader() {
  const { nickname } = useParams()
  const { data: user, isLoading, isError } = useGetUserProfile(nickname)

  if (isLoading) return <div>Loading</div>
  if (isError) return <div className="py-8 text-red-600">Error: User not found</div>

  if (!user) return

  return (
    <div className="flex flex-col gap-4 md:flex-row md:gap-8 mt-8 lg:mt-16">
      <img
        loading="lazy"
        src={user.picture}
        alt={user.name}
        className="rounded-full w-20 h-20 md:w-40 md:h-40"
        referrerPolicy="no-referrer"
        data-testid="profile-avatar"
      />
      <div>
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-2xl">{user.name}</h2>
        </div>
        <p className="text-gray-500 text-sm max-w-xs mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium minus aliquam vero quia sunt ab tenetur adipisci.
        </p>
      </div>
    </div>
  )
}
