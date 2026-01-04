import React from 'react'
import { Plus } from 'lucide-react'
import { Button } from './ui/button'
function CreateBtn({ onOpen }: { onOpen: () => void }) {
    return (
        <div
            onClick={onOpen}
            className="group cursor-pointer w-full h-[280px]"
        >
            <div className="h-54 flex items-center justify-center rounded-xl border-2 border-dashed border-neutral-500">
                <Plus className="text-neutral-500" />
            </div>

            <div className="p-4 px-1">
                <h3 className="text-sm font-medium truncate">
                    Create New Project
                </h3>
            </div>
        </div>
    )
}

export default CreateBtn
