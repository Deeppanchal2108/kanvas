import HomePage from "@/components/home-page"
import RoomCard from "@/components/room-card"
export default function Dashboard() {
  return (
    <div className="h-screen w-full flex flex-col bg-secondary text-foreground">



        <h1 className="px-6 py-4 text-xl font-semibold ">
        Projects
        </h1>
  

      <main className="flex-1 overflow-y-auto">
        <div className="px-6 py-6">
          <HomePage />
        </div>
      </main>

    </div>
  )
}
