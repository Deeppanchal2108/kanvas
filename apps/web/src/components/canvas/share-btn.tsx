'use client'
import React, { useState , useEffect} from 'react'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { toast } from 'sonner'
import { Copy, Share2, Check } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import axios from 'axios'
import { Room } from './tools'
import { AxiosError } from 'axios'

import api from '@/lib/api'



const baseBtn =
    "h-10 w-10 sm:h-10 sm:w-10  flex items-center  justify-center rounded-[6px]   sm:rounded-[10px] transition cursor-pointer ";

function ShareBtn({room }:{
    room:Room 
}) {
    
    // console.log("ShareBtn room:", room , room?.key );

    const [isPublic, setIsPublic] = useState(false);
    const [link, setLink] = useState("");

    const [copied, setCopied] = useState(false);


    useEffect(() => {
        if (room) {
            setIsPublic(room.sharedType === "public");
            setLink(`http://localhost:3000/canvas/${room.id}?sharedKey=${room.key}`);
        }
    }, [room]);

    const changeVisibility = async (nextState: boolean) => { 

        if (!room) return;

        try {
            const response = await api.get(
                `/user/room/${room.id}/toggle-visibility`,
                { withCredentials: true }
            );

            setIsPublic(response.data.sharedType === "public");
        } catch (err) {
                // console.error("Error fetching room data:", error);

                const error = err as AxiosError;
                if (error.response) {
                    if (error.response.status === 404) {
                        toast.error("Room not found");
                    } else if (error.response.status === 403) {
                        toast.error("You are not authorized to change the visibility of this room");
                    } else {
                        toast.error("Failed to change visibility");
                    }
                } else {
               
                    toast.error("Failed to change visibility");
                }
            }
       
    }


    const copyShareKey = async () => {
        await navigator.clipboard.writeText(link);
        setCopied(true);
        toast.success("Share key copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        className={`${baseBtn} hover:!bg-primary/30`}
                    >
                        <div className="relative">
                            <Share2 width={16} height={16} strokeWidth={2} />
                        </div>
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-80 border-none mt-3 p-4">
                    <div className="space-y-6">

                        {/* <div>
                            <h3 className="font-semibold text-lg">Share Canvas</h3>
                            <p className="text-xs text-muted-foreground mt-1">
                                Share your canvas with others using this key
                            </p>
                        </div> */}

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="">
                                    <Label htmlFor="visibility" className="text-sm font-medium">
                                        Visibility
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        {isPublic ? "Anyone with the key can view" : "Only you can view"}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-muted-foreground">
                                        {isPublic ? "Public" : "Private"}
                                    </span>
                                    <Switch
                                        id="visibility"
                                        checked={isPublic}
                                        onCheckedChange={(checked) => changeVisibility(checked)}
                                    />

                                </div>
                            </div>

                            {isPublic && (
                                <div className="space-y-2">
                                    <Label htmlFor="share-key" className="text-sm font-medium">
                                        Share Key
                                    </Label>

                                    <div className="flex items-center gap-2">
                                        <Input
                                            id="share-key"
                                            value={link}
                                            readOnly
                                            className="flex-1 font-mono text-sm text-foreground/90 select-all overflow-x-auto whitespace-nowrap"
                                        />

                                        <Button
                                            size="icon"
                                            variant="outline"
                                            onClick={copyShareKey}
                                            className="shrink-0 hover:bg-accent"
                                        >
                                            {copied ? (
                                                <Check className="w-4 h-4 text-green-500" />
                                            ) : (
                                                <Copy className="w-4 h-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    )
}

export default ShareBtn
