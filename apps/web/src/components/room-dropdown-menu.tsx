"use client"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Ellipsis, PencilLine, Trash } from "lucide-react"
import React from "react"
import { useState } from "react"

import DeleteDialog from "./delete-dialog"
import RenameDialog from "./rename-dialog"
import api from "@/lib/api"
import { toast } from "sonner"

import { useRouter } from "next/navigation"

function RoomDropdownMenu({
    slug,
    id,
}: {
    slug: string
    id: string
    }) {
    const router = useRouter()

    const [deleteOpen, setDeleteOpen] = useState(false)
    const [renameOpen, setRenameOpen] = useState(false)
    const [loading , setLoading]=useState(false)
    const handleDelete = async () => {
        try {
            setLoading(true)

            await api.delete(`/user/room/${id}`)

            toast.success("Room deleted successfully")
            setDeleteOpen(false)

            router.push("/dashboard") 
        } catch (error: any) {
            toast.error(
                error?.response?.data?.message || "Failed to delete room"
            )
        } finally {
            setLoading(false)
        }
    }

    const handleRename = async (newName: string) => {
        try {
            setLoading(true)

            await api.patch(`/user/room/${id}`, {
                slug: newName,
            })

            toast.success("Room renamed successfully")
            setRenameOpen(false)

            router.push("/dashboard") 
        } catch (error: any) {
            toast.error(
                error?.response?.data?.message || "Failed to rename room"
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <Ellipsis className="cursor-pointer" />
                </DropdownMenuTrigger>

                <DropdownMenuContent className="font-outfit">
                    <DropdownMenuItem
                        onClick={() => setRenameOpen(true)}
                        className="flex items-center gap-4"
                    >
                        <PencilLine className="h-4 w-4" />
                        Rename
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => setDeleteOpen(true)}
                        className="flex items-center gap-4 text-red-600 focus:text-red-600"
                    >
                        <Trash className="h-4 w-4" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <RenameDialog
                open={renameOpen}
                onOpenChange={setRenameOpen}
                onConfirm={handleRename}
                defaultValue={slug} 
            />

            <DeleteDialog
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onConfirm={handleDelete}
            />
        </>
    )
}

export default RoomDropdownMenu
