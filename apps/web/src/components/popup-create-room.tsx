import * as React from "react"
import { toast } from "sonner"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type PopUpCreateRoomProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (roomName: string) => void
}

function PopUpCreateRoom({
    open,
    onOpenChange,
    onSubmit,
}: PopUpCreateRoomProps) {
    const [roomName, setRoomName] = React.useState("")

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!roomName.trim()) {
            toast.error("Room name is required")
            return
        }

        onSubmit(roomName)
        setRoomName("")
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange} >
            <DialogContent className="sm:max-w-[400px] font-outfit bg-secondary">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Create Room</DialogTitle>
                        <DialogDescription>
                            Enter a name for your room.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-3 py-4">


                        <Label htmlFor="room-name">Room name</Label>

                        <Input
                            id="room-name"
                            name="room-name"
                            placeholder="My awesome room"
                            value={roomName}
                            onChange={(e) => setRoomName(e.target.value)}
                            autoFocus
                            
                            autoComplete="off"
                        />
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </DialogClose>

                        <Button type="submit">
                            Create
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default PopUpCreateRoom
