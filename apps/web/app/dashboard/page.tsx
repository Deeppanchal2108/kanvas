
import HomePage from "@/components/home-page"
import ApiButton from "@/components/apiRelated/api-button"
export default function Dashboard() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-secondary text-foreground">

      <div className="px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold font-outfit">
          Projects
        </h1>

        <ApiButton />
      </div>


        <div className="">
          <HomePage />
        </div>
      
    </div>
  )
}
