"use client"
import * as React from "react"
import { toast } from "sonner"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import api from "@/lib/api"
import { Trash2, CheckCircle, XCircle } from "lucide-react"

type ApiKeyDialogProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: (apiKey: string) => void
}

type GeminiStatus = {
    hasKey: boolean
    last4?: string
    status?: "ok" | "invalid" | "quota_exceeded" | "missing"
}

function ApiKeyDialog({ open, onOpenChange, onConfirm }: ApiKeyDialogProps) {
    const [key, setKey] = React.useState("")
    const [loading, setLoading] = React.useState(false)
    const [status, setStatus] = React.useState<GeminiStatus | null>(null)
    const [saving, setSaving] = React.useState(false)


    React.useEffect(() => {
        if (!open) return

        async function fetchStatus() {
            setLoading(true)
            try {
                const res = await api.get("/user/gemini/status")
                setStatus(res.data)
            } catch {
                setStatus({ hasKey: false, status: "missing" })
            } finally {
                setLoading(false)
            }
        }

        fetchStatus()
    }, [open])


    
    async function handleSave(e: React.FormEvent) {
        e.preventDefault()

        if (!key.trim()) {
            toast.error("API key is required")
            return
        }

        try {
            setSaving(true)
            await onConfirm(key.trim())
            setKey("")
        } finally {
            setSaving(false)
        }
    }


    async function handleTest() {
        try {
            const res = await api.get("/user/gemini/status")
            setStatus(res.data)
            toast.success("Gemini API key is valid")
        } catch {
            toast.error("Gemini API key test failed")
        }
    }

    async function handleDelete() {
        try {
            await api.delete("/user/gemini/key")
            toast.success("Gemini API key removed")
            setStatus({ hasKey: false, status: "missing" })
        } catch {
            toast.error("Failed to delete API key")
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px] font-poppins bg-secondary">
                <DialogHeader>
                    <DialogTitle>Gemini API Key</DialogTitle>
                    <DialogDescription>
                        Manage your Gemini API key used for AI features.
                    </DialogDescription>
                </DialogHeader>

                {loading ? (<div className="flex items-center justify-center py-10 text-sm text-muted-foreground">
                    <svg
                        className="mr-2 h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                    </svg>
                    Checking Gemini API key…
                </div>): status?.hasKey ? (
                    
                    <div className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3">
                            <span className="text-sm">
                                •••• {status.last4}
                            </span>

                            {status.status === "ok" ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                                <XCircle className="h-4 w-4 text-red-500" />
                            )}
                        </div>

                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                className="flex-1"
                                onClick={handleTest}
                            >
                                Test
                            </Button>
                            <Button
                                variant="destructive"
                                className="flex-1"
                                onClick={handleDelete}
                            >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Delete
                            </Button>
                        </div>
                    </div>
                ) : (
                    /* 🆕 NO KEY VIEW */
                    <form onSubmit={handleSave} className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="api-key">API Key</Label>
                            <Input
                                id="api-key"
                                placeholder="AIza..."
                                value={key}
                                onChange={(e) => setKey(e.target.value)}
                                autoFocus
                                autoComplete="off"
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                                    <Button type="submit" disabled={saving}>
                                        {saving && (
                                            <svg
                                                className="mr-2 h-4 w-4 animate-spin"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                    fill="none"
                                                />
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                                />
                                            </svg>
                                        )}
                                        {saving ? "Saving…" : "Save"}
                                    </Button>

                        </DialogFooter>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    )
}

export default ApiKeyDialog
