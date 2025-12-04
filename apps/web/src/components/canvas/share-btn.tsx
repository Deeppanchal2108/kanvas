'use client'
import React, { useState } from 'react'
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



const baseBtn =
    "h-12 w-12 flex items-center justify-center rounded-full transition cursor-pointer";

function ShareBtn({room }:{
    room:Room | null
}) {
    
    const [isPublic, setIsPublic] = useState(room?.sharedType==="public"?true:false);
    const [link, setLink] = useState(`http://localhost:3000/canvas/${room?.id}?sharedKey=${room?.key}` );
    const [copied, setCopied] = useState(false);


    const changeVisibility = async () => { 


            try {
                const response = await axios.get(`http://localhost:3001/api/user/room/1/toggle-visibility`, {
                    headers: { Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ZDIyMWY1YS05OTJhLTQ0NDAtYTM3Ni04NTBiZDRjNmZlZjQiLCJpYXQiOjE3NjQ4NjEyNTMsImV4cCI6MTc2NTQ2NjA1M30.CrLo-gBzpV2jq7vtJEY9-0s6RCzQE-YWSg9nNyfXagE"}` }
                });
                
                console.log("Visibility changed:", response.data);
                setIsPublic(response.data.sharedType === "public");
            } catch (error) {
                console.error("Error fetching room data:", error);
               toast.error("Failed to change visibility");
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
                        className={`${baseBtn} hover:!bg-primary/50`}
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
                                        onCheckedChange={()=>changeVisibility()}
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
