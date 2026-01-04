import HomePage from "@/components/home-page"
import RoomCard from "@/components/room-card"
export default function Dashboard() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-secondary text-foreground">


      <h1 className="px-6 py-4 text-xl font-semibold font-pop-sans font-pop">
        Projects
        </h1>
  

        <div className="">
          <HomePage />
        </div>
      
    </div>
  )
}
