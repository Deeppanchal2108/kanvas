"use client"
import React from "react"
import { Button } from "@/components/ui/button"

import { Key } from "lucide-react"
import ApiKeyDialog from "./apikey-dialog"
import api from "@/lib/api"
import { toast } from "sonner"

function ApiButton() {
    const [open, setOpen] = React.useState(false)

    async function handleConfirm(apiKey: string) {
        try {
            await api.post("/user/gemini/key", { apiKey })

            toast.success("Gemini API key saved successfully")
            setOpen(false)
        } catch (err: any) {
            toast.error(
                err.response?.data?.message ||
                "Failed to save Gemini API key"
            )
        }
    }

    return (
        <>
            <div className="w-full max-w-[12rem] sm:max-w-3xs font-main">
                <Button
                    variant="outline"
                    onClick={() => setOpen(true)}
                    className="w-full rounded-full bg-secondary border border-white/10 px-4 py-2.5 h-auto text-foreground/70"
                >
                    <div className="grid grid-cols-[auto_1fr_auto] items-center w-full gap-2">
                        <Key className="h-4 w-4" />

                        <span className="text-sm text-center truncate">
                            Enter Gemini API Key
                        </span>

                        <span />
                    </div>

                </Button>
            </div>

            <ApiKeyDialog
                open={open}
                onOpenChange={setOpen}
                onConfirm={handleConfirm}
            />
        </>
    )
}

export default ApiButton
