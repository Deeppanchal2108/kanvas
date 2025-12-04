"use client"
import React, { useEffect } from "react";
import { Tool } from "./canvas";
import axios from "axios";
import {
    Circle,
    Hand,
    Minus,
    RectangleHorizontal,
    MousePointer,
    Share2,
    SquarePen
} from "lucide-react";
import ShareBtn from "./share-btn";
import { Button } from "../ui/button";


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
                 const response = await axios.get(`http://localhost:3001/api/user/room/1`, {
                     headers: { Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ZDIyMWY1YS05OTJhLTQ0NDAtYTM3Ni04NTBiZDRjNmZlZjQiLCJpYXQiOjE3NjQ4NjEyNTMsImV4cCI6MTc2NTQ2NjA1M30.CrLo-gBzpV2jq7vtJEY9-0s6RCzQE-YWSg9nNyfXagE"}` }
                 });
                 console.log("Room data:", response.data.room);
                 setRoom(response.data.room);
             } catch (error) {
                 console.error("Error fetching room data:", error);
                 setRoom(null);
             }
         };
     
         getRoomData()
},[roomId]);


    
    const baseBtn =
        "h-12 w-12  flex items-center  justify-center rounded-lg transition cursor-pointer rounded-full ";

    return (
        <div
            className={`flex flex-row bg-secondary  h-15 w-[398px] rounded-[12px] mt-4 items-center justify-around cursor-pointer px-1`}
        >
            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "rect" ? "bg-primary/50" : ""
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
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "elip" ? "bg-primary/50 " : ""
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
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "line" ? "bg-primary/50 " : ""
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
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "grab" ? "bg-primary/50 " : ""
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
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "cursor" ? "bg-primary/50 " : ""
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
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "pencil" ? "bg-primary/50 " : ""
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

            <div className="w-px h-10 bg-white/50 mx-2" />
            <ShareBtn room={room} />

            

        </div>
    );
}

export default Tools;
