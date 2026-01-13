
import AllProjects from "@/components/all-projects"
export default function Dashboard() {
    return (
        <div className="min-h-screen w-full flex flex-col bg-secondary text-foreground">


            <h1 className="px-6 py-4 text-xl font-semibold font-outfit " >
                All projects
            </h1>


            <div className="">
                <AllProjects />
            </div>

        </div>
    )
}
