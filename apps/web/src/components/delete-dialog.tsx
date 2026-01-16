import * as React from "react"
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

function DeleteDialog({
    open,
    onOpenChange,
    onConfirm,
}: {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: () => void
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px] font-poppins bg-secondary">
                <DialogHeader>
                    <DialogTitle className="text-red-600">
                        Delete Room
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. Are you sure you want to delete this room?
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>

                    <Button
                        variant="destructive"
                        onClick={onConfirm}
                    >
                        Delete
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default DeleteDialog
