import UserProfileHeader from "@/features/users/components/user-profile-header"
import UserProfileTabs from "@/features/users/components/user-profile-tabs"

export default function UserProfilePage() {
  return (
    <div className="py-8 md:py-16">
      <UserProfileHeader />
      <UserProfileTabs />
    </div>
  )
}
