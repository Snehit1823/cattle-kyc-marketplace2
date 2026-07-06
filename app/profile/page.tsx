import { UserDashboard } from "@/components/user-dashboard"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "User Profile | PashuConnect",
  description: "Manage your farm profile and account settings",
}

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <UserDashboard />
    </>
  )
}
