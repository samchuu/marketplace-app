import UserProfileHeader from "@/features/users/components/user-profile-header"
import UserProfileTabs from "@/features/users/components/user-profile-tabs"

export default function UserProfilePage() {
  return (
    <div className="flex flex-col items-start gap-6 py-8 md:py-16">
      <UserProfileHeader />
      <UserProfileTabs />
    </div>
  )
}
