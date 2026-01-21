"use client"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Ellipsis, PencilLine, Trash , Edit } from "lucide-react"
import React from "react"

import { useState } from "react"

import DeleteDialog from "./delete-dialog"
import RenameDialog from "./rename-dialog"
import api from "@/lib/api"
import { toast } from "sonner"

import { useRouter } from "next/navigation"
import { Input } from "./ui/input"

function RoomDropdownMenu({
    slug,
    id,
    setImageUrl ,
    setName
}: {
    slug: string
        id: string
        setImageUrl: (url: string) => void
        setName :(name :string )=>void 
    }) {
    const router = useRouter()

    const [deleteOpen, setDeleteOpen] = useState(false)
    const [renameOpen, setRenameOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    // const fileInputRef = useRef<HTMLInputElement | null>(null)
    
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

            setName(newName)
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


    const handleThumbnailChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0]
        if (!file) return

        try {
            setLoading(true)
            setMenuOpen(false)

            const formData = new FormData()
            formData.append("file", file)

            const uploadRes = await api.post("/upload", formData)

            const { secure_url } = uploadRes.data

            await api.patch(`/user/room/${id}`, {
                imageUrl: secure_url,
            })

            setImageUrl(secure_url)


            toast.success("Thumbnail updated")

        } catch (error: any) {
            // console.log(error )
            toast.error("Failed to update thumbnail")
        } finally {
            setLoading(false)
            // if (fileInputRef.current) {
            //     fileInputRef.current.value = "" 
            // }
        }
    }

    return (
        <>
            {/* <Input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleThumbnailChange}
            /> */}
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
                <DropdownMenuTrigger>
                    <Ellipsis className="cursor-pointer" />
                </DropdownMenuTrigger>

                <DropdownMenuContent className="font-main">
                    <DropdownMenuItem asChild disabled={loading}
                        onSelect={(e) => e.preventDefault()}>
                        <label className="flex items-center gap-4 cursor-pointer w-full">
                            <Edit className="h-4 w-4" />
                            Edit thumbnail

                            <Input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleThumbnailChange}
                            />
                        </label>
                    </DropdownMenuItem>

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
