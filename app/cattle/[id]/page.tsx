import { CattleProfile } from "@/components/cattle-profile"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Cattle Profile | PashuConnect",
  description: "View detailed cattle information and health records",
}

export default async function CattleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <>
      <Navbar />
      <CattleProfile id={id} />
    </>
  )
}