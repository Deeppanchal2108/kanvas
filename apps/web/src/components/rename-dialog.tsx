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
import { useEffect } from "react"
import { Label } from "@/components/ui/label"

type RenameDialogProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: (newName: string) => void
    defaultValue?: string
}

function RenameDialog({
    open,
    onOpenChange,
    onConfirm,
    defaultValue = "",
}: RenameDialogProps) {
    const [name, setName] = React.useState(defaultValue)

    useEffect(() => {
        if (open) setName(defaultValue)
    }, [open, defaultValue])

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!name.trim()) {
            toast.error("Name is required")
            return
        }

        onConfirm(name.trim())
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px] font-poppins bg-secondary">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Rename Room</DialogTitle>
                        <DialogDescription>
                            Enter a new name for this room.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-3 py-4">
                        <Label htmlFor="room-name">Room name</Label>
                        <Input
                            id="room-name"
                            placeholder="Enter room name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                            Rename
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default RenameDialog
