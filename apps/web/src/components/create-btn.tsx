import React from 'react'
import { Plus } from 'lucide-react'
import { Button } from './ui/button'

function CreateBtn({
    onOpen
}: {
    onOpen: ()=>void
}) {
    return (
      
        <Button onClick={onOpen}>
      <div

          className="
        group cursor-pointer bg-transparent
    w-[340px]
    h-[280px]
        
      "
      >
          <div className="relative h-54 bg-transparent flex justify-center items-center rounded-xl overflow-hidden border-neutral-500 border-2 border-dashed">
             <Plus className='text-neutral-500'/>
          </div>

          <div className="p-4 px-1">
              <h3 className="text-sm font-medium text-foreground truncate">
                  Create New Project
              </h3>

            
          </div>
            </div>
        </Button>
  )
}

export default CreateBtn
