import React from "react";
import { Tool } from "./canvas";
import {
    Circle,
    Hand,
    Minus,
    RectangleHorizontal,
    MousePointer,
    SquarePen
} from "lucide-react";
import { Button } from "../ui/button";

function Tools({
    selectedTool,
    setSelectedTool,
    
    setGameTool,
}: {
    selectedTool: Tool;
    setSelectedTool: (s: Tool) => void;
    
    setGameTool: (s: Tool) => void;
}) {
    const select = (tool: Tool) => {
        setSelectedTool(tool);
        setGameTool(tool);
    };

   

    const baseBtn =
        "h-10 w-10 flex items-center justify-center rounded-lg transition cursor-pointer rounded-full ";

    return (
        <div
            className={`flex flex-row bg-secondary  h-12 w-[330px] rounded-[12px] mt-4 items-center justify-around cursor-pointer px-1`}
        >
            <Button
                variant="ghost"
                className={`${baseBtn}  relative hover:!bg-primary/50 ${selectedTool === "rect" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("rect")}
            >
                <RectangleHorizontal
                    width={16}
                    height={16}
                    strokeWidth={2}
                />
                <div className="absolute bottom-2 right-0 text-[10px] leading-none px-1 rounded  text-foreground ">
                    1
                </div>
               
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} relative hover:!bg-primary/50 ${selectedTool === "elip" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("elip")}
            >
                <Circle width={16} height={16} strokeWidth={2} />
                <div className="absolute bottom-2 right-0 text-[10px] leading-none px-1 rounded  text-foreground ">
                    2
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} relative hover:!bg-primary/50 ${selectedTool === "line" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("line")}
            >
                <Minus width={16} height={16} strokeWidth={2} />
                <div className="absolute bottom-2 right-0 text-[10px] leading-none px-1 rounded  text-foreground ">
                    3
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/50 relative ${selectedTool === "grab" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("grab")}
            >
                <Hand width={16} height={16} strokeWidth={2} />

                <div className="absolute bottom-2 right-0 text-[10px] leading-none px-1 rounded  text-foreground ">
                    4
                </div>
            </Button>


            <Button
                variant="ghost"
                className={`${baseBtn} relative hover:!bg-primary/50 ${selectedTool === "cursor" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("cursor")}
            >
                <MousePointer width={16} height={16} strokeWidth={2} />
                <div className="absolute bottom-2 right-0 text-[10px] leading-none px-1 rounded  text-foreground ">
                    5
                </div>
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} relative  hover:!bg-primary/50 ${selectedTool === "pencil" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("pencil")}
            >
                <SquarePen width={16} height={16} strokeWidth={2} />
                <div className="absolute bottom-2 right-0 text-[10px] leading-none px-1 rounded  text-foreground ">
                    6
                </div>
            </Button>
        </div>
    );
}

export default Tools;
