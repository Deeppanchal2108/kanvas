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

type PopUpJoinRoomProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (inviteCode: string) => void
}

function PopUpJoinRoom({
    open,
    onOpenChange,
    onSubmit,
}: PopUpJoinRoomProps) {
    const [inviteCode, setInviteCode] = React.useState("")

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!inviteCode.trim()) {
            toast.error("Invite code is required")
            return
        }
        onSubmit(inviteCode)
        setInviteCode("")
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px] font-poppins bg-secondary">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Join Project</DialogTitle>
                        <DialogDescription>
                            Enter the invite code to join a project.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-3 py-4">
                        <Label htmlFor="invite-code">Invite code</Label>
                        <Input
                            id="invite-code"
                            name="invite-code"
                            placeholder="Enter invite code"
                            value={inviteCode}
                            onChange={(e) => setInviteCode(e.target.value)}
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
                            Join
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default PopUpJoinRoom