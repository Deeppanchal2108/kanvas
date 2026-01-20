import { Skeleton } from "@/components/ui/skeleton"

export function RoomCardSkeleton() {
    return (
        <div
            className="
        w-full
        h-[300px]
        bg-transparent
        font-main
        relative
      "
        >
        
            <div className="relative h-[220px] rounded-xl overflow-hidden">
                <Skeleton className="h-full w-full rounded-xl" />
            </div>

            <div className="p-3 px-1 space-y-2">
            
                <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-[60%]" />
                    <Skeleton className="h-6 w-6 rounded-full" />
                </div>

                <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-[45%]" />
                    <Skeleton className="h-5 w-14 rounded-md" />
                </div>
            </div>
        </div>
    )
}
