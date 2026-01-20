"use client"
import React, { useEffect } from "react";
import { Tool } from "./canvas";
import api from "@/lib/api";
import {
    Circle,
    Hand,
    Minus,
    RectangleHorizontal,
    MousePointer,
    Share2,
    SquarePen,
    Heading 
} from "lucide-react";
import ShareBtn from "./share-btn";
import { Button } from "@/components/ui/button"



export interface Room{
    id: string;
    key: string;
    sharedType: string;
    slug: string;
}
 function Tools({
    selectedTool,
    setSelectedTool,
    setGameTool,
    roomId
}: {
    roomId: string;
    selectedTool: Tool;
    setSelectedTool: (s: Tool) => void;
    setGameTool: (s: Tool) => void;
     }) {
     
     const [room, setRoom] = React.useState<Room | null>(null);
    const select = (tool: Tool) => {
        setSelectedTool(tool);
        setGameTool(tool);
    };

     
     useEffect(() => {
         const getRoomData = async () => {
             try {
                 const response = await api.get(`/user/room/${roomId}`);
                //  console.log("Room data:", response.data.room);
                 setRoom(response.data.room);
             } catch (error) {
                 console.error("Error fetching room data:", error);
                 setRoom(null);
             }
         };
     
         getRoomData()
},[roomId]);


    
    const baseBtn =
        "h-10 w-10 sm:h-10 sm:w-10  flex items-center  justify-center rounded-[6px]   sm:rounded-[10px] transition cursor-pointer ";

    return (
        <div
            className={`flex flex-row bg-sidebar-accent  h-13 sm:h-15 w-[340px] sm:w-[370px]  md:w-[410px] rounded-[12px] mt-4 items-center justify-around cursor-pointer px-1 font-main`}
        >
            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "rect" ? "bg-primary/30" : ""
                    }`}
                onClick={() => select("rect")}
            >
                <div className="relative">
                    <RectangleHorizontal
                        width={16}
                        height={16}
                        strokeWidth={2}
                    />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        1
                    </div>
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "elip" ? "bg-primary/30 " : ""
                    }`}
                onClick={() => select("elip")}
            >
                <div className="relative">
                    <Circle width={16} height={16} strokeWidth={2} />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        2
                    </div>
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "line" ? "bg-primary/30 " : ""
                    }`}
                onClick={() => select("line")}
            >
                <div className="relative">
                    <Minus width={16} height={16} strokeWidth={2} />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        3
                    </div>
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "grab" ? "bg-primary/30 " : ""
                    }`}
                onClick={() => select("grab")}
            >
                <div className="relative">
                    <Hand width={16} height={16} strokeWidth={2} />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        4
                    </div>
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "cursor" ? "bg-primary/30 " : ""
                    }`}
                onClick={() => select("cursor")}
            >
                <div className="relative">
                    <MousePointer width={16} height={16} strokeWidth={2} />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        5
                    </div>
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "pencil" ? "bg-primary/30 " : ""
                    }`}
                onClick={() => select("pencil")}
            >
                <div className="relative">
                    <SquarePen width={16} height={16} strokeWidth={2} />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        6
                    </div>
                </div>
            </Button>
            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/30 ${selectedTool === "text" ? "bg-primary/30 " : ""
                    }`}
                onClick={() => select("text")}
            >
                <div className="relative">
                    <Heading width={16} height={16} strokeWidth={2} />
                    <div className="absolute top-3 left-3 text-[10px] leading-none px-1 rounded text-foreground">
                        7
                    </div>
                </div>
            </Button>
            <div className="w-px h-10 bg-primary/30  mx-1 sm:mx-2" />
            <ShareBtn room={room!} />

            

        </div>
    );
}

export default Tools;
