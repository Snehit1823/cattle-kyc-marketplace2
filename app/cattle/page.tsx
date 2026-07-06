import { CattleDashboard } from "@/components/cattle-dashboard"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "My Cattle | PashuConnect",
  description: "Manage and monitor your cattle inventory",
}

export default function CattlePage() {
  return (
    <>
      <Navbar />
      <CattleDashboard />
    </>
  )
}
