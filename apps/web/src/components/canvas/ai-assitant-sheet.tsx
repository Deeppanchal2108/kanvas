"use client"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import api from "@/lib/api"
import { Sparkles, Send, Sparkle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Message {
    id: string
    role: "user" | "assistant" | "loading"
    content: string
    timestamp: Date
}

export function AIAssistantSheet({ game }: { game: any }) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "init",
            role: "assistant",
            content:
                "Hi 👋 I can help you create and edit things on the canvas.\n\nJust describe what you want. I might make mistakes, so feel free to adjust or ask again.",
            timestamp: new Date(),
        }
    ])
    const [inputValue, setInputValue] = useState("")
    const [isOpen, setIsOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false);
    const scrollEndRef = useRef<HTMLDivElement>(null)

    const scale = game?.scale || 1

    const screenWidth =
        game?.canvas?.width ??
        (typeof window !== "undefined" ? window.innerWidth : 0)

    const screenHeight =
        game?.canvas?.height ??
        (typeof window !== "undefined" ? window.innerHeight : 0)

    const centerX =
        (-(game?.panX || 0) + screenWidth / 2) / scale

    const centerY =
        (-(game?.panY || 0) + screenHeight / 2) / scale

    const worldWidth = screenWidth / scale
    const worldHeight = screenHeight / scale

    const visibleBounds = {
        minX: centerX - worldWidth / 2,
        minY: centerY - worldHeight / 2,
        maxX: centerX + worldWidth / 2,
        maxY: centerY + worldHeight / 2,
        width: worldWidth,
        height: worldHeight,
    }

    useEffect(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userText = inputValue;

        const chatHistory = messages
            .filter(m => m.role !== "loading")
            .map(m => ({
                role: m.role,
                content: m.content
            }));

        const userMsg: Message = {
            id: crypto.randomUUID(),
            role: "user",
            content: userText,
            timestamp: new Date(),
        };

        const loadingMsg: Message = {
            id: "loading",
            role: "loading",
            content: "",
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg, loadingMsg]);
        setInputValue("");
        setIsLoading(true);

        try {
            const payload = {
                userMessage: userText,
                chatHistory: chatHistory,
                existingShapes: game?.existingShape || [],
                viewport: {
                    centerX,
                    centerY,
                    scale,
                    visibleBounds
                },
                recentActions: []
            };

            const response = await api.post("/ai", payload);
            const data = response.data || response;

            const aiMsg: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: data.chatResponse,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev.filter(m => m.id !== "loading"), aiMsg]);

            if (data.actions && Array.isArray(data.actions)) {
                // console.log("into the if section : ", data.actions)
                game.applyAiActions(data.actions);
            }

        } catch (error) {
            console.error("AI Error:", error);
            setMessages((prev) => [
                ...prev.filter(m => m.id !== "loading"),
                {
                    id: `error-${Date.now()}`,
                    role: "assistant",
                    content: "Sorry, I encountered an error processing that request.",
                    timestamp: new Date()
                }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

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
            <SheetContent className="w-full sm:max-w-[400px] p-0 flex flex-col bg-[#0a0a0a] border-l border-border font-second h-[100dvh]">
                <SheetHeader className="px-6 py-4 border-b border-border shrink-0">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
                                <Sparkle className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <SheetTitle className="text-base font-semibold">AI Assistant</SheetTitle>
                            </div>
                        </div>
                    </div>
                </SheetHeader>

                <ScrollArea className="flex-1 overflow-y-auto">
                    <div className="px-6 py-4 space-y-6">
                        {messages.map((message) => (
                            <div key={message.id} className="space-y-2">
                                {message.role === "loading" ? (
                                    <>
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shrink-0">
                                                <Sparkle className="h-3 w-3 text-white animate-pulse" />
                                            </div>
                                            <span className="text-xs font-medium">AI Assistant</span>
                                        </div>
                                        <div className="ml-8 p-3 rounded-lg bg-muted/50">
                                            <div className="flex items-center gap-1">
                                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="flex items-center gap-2">
                                            {message.role === "assistant" ? (
                                                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shrink-0">
                                                    <Sparkle className="h-3 w-3 text-white" />
                                                </div>
                                            ) : (
                                                <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center shrink-0">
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
                                    </>
                                )}
                            </div>
                        ))}
                        <div ref={scrollEndRef} />
                    </div>
                </ScrollArea>

                <div className="shrink-0 border-t border-border bg-[#0a0a0a]">
                    <div className="px-4 py-3">
                        <div className="relative">
                            <Input
                                placeholder="Describe a whiteboard element..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={isLoading}
                                className="pr-20 bg-muted/50 border-border focus-visible:ring-1 focus-visible:ring-primary"
                                onFocus={(e) => {
                                    e.target.scrollIntoView({ behavior: "smooth", block: "center" })
                                }}
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                <Button
                                    size="icon"
                                    className="h-8 w-8 bg-primary hover:bg-primary/90"
                                    onClick={handleSendMessage}
                                    disabled={!inputValue.trim() || isLoading}
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}