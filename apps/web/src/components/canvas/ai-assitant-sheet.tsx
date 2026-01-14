"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Sparkles, Send, Paperclip, Mic, Sparkle, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"

interface Message {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: Date
}

export function AIAssistantSheet() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "I've analyzed the initial sketch. To complete the User Authentication Flow, we should consider adding a Forgot Password branch and MFA verification.",
            timestamp: new Date(),
        },
    ])
    const [inputValue, setInputValue] = useState("")
    const [isOpen, setIsOpen] = useState(false)

    const handleSendMessage = () => {
        if (!inputValue.trim()) return

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: inputValue,
            timestamp: new Date(),
        }

        setMessages((prev) => [...prev, userMessage])
        setInputValue("")

        // Simulate AI response
        setTimeout(() => {
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "I understand your request. Let me help you with that.",
                timestamp: new Date(),
            }
            setMessages((prev) => [...prev, aiMessage])
        }, 1000)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    const suggestedActions = [
        "Explain flowchart",
        "Add sticky notes",
        "Optimize layout",
    ]

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="outline"
                    className="h-12 w-12 bg-sidebar-accent rounded-full flex items-center justify-center hover:bg-primary/30 transition shadow-lg"
                    title="AI Assistant"
                >
                    <Sparkles width={20} height={20} strokeWidth={2} />
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-[400px] p-0 flex flex-col bg-[#0a0a0a] border-l border-border">
                <SheetHeader className="px-6 py-4 border-b border-border flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                <Sparkle className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <SheetTitle className="text-base font-semibold">AI Assistant</SheetTitle>
                                <p className="text-xs text-muted-foreground">MONOCHROME ENGINE</p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setIsOpen(false)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </SheetHeader>

                <ScrollArea className="flex-1 px-6">
                    <div className="py-4 space-y-6">
                        {messages.map((message) => (
                            <div key={message.id} className="space-y-2">
                                <div className="flex items-center gap-2">
                                    {message.role === "assistant" ? (
                                        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                                            <Sparkle className="h-3 w-3 text-white" />
                                        </div>
                                    ) : (
                                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                            <span className="text-xs font-semibold">U</span>
                                        </div>
                                    )}
                                    <span className="text-xs font-medium">
                                        {message.role === "assistant" ? "AI Assistant" : "You"}
                                    </span>
                                </div>
                                <div
                                    className={`ml-8 p-3 rounded-lg ${message.role === "assistant"
                                            ? "bg-muted/50"
                                            : "bg-primary/10 border border-primary/20"
                                        }`}
                                >
                                    <p className="text-sm leading-relaxed">{message.content}</p>
                                </div>
                                {message.role === "assistant" && message.id === "1" && (
                                    <div className="ml-8 flex gap-2 flex-wrap">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 text-xs rounded-full"
                                        >
                                            <Sparkles className="h-3 w-3 mr-1" />
                                            Add MFA Logic to Canvas
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 text-xs rounded-full"
                                        >
                                            Generate Specs
                                        </Button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                <div className="flex-shrink-0 border-t border-border">
                    <div className="px-4 py-3">
                        <div className="flex gap-2 mb-3 flex-wrap">
                            {suggestedActions.map((action) => (
                                <Badge
                                    key={action}
                                    variant="secondary"
                                    className="cursor-pointer hover:bg-secondary/80 text-xs px-3 py-1"
                                    onClick={() => setInputValue(action)}
                                >
                                    {action}
                                </Badge>
                            ))}
                        </div>
                        <div className="relative">
                            <Input
                                placeholder="Describe a whiteboard element..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                className="pr-24 bg-muted/50 border-border focus-visible:ring-1 focus-visible:ring-primary"
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    title="Attach file"
                                >
                                    <Paperclip className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    title="Voice input"
                                >
                                    <Mic className="h-4 w-4" />
                                </Button>
                                <Button
                                    size="icon"
                                    className="h-8 w-8 bg-primary hover:bg-primary/90"
                                    onClick={handleSendMessage}
                                    disabled={!inputValue.trim()}
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <p className="text-[10px] text-muted-foreground text-center mt-2">
                            System operates in a graysacle coherent engine
                        </p>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}