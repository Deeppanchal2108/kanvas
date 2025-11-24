import React from "react";
import { Tool } from "./canvas";
import {
    Circle,
    Grab,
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
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "rect" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("rect")}
            >
                <RectangleHorizontal
                    width={16}
                    height={16}
                    strokeWidth={2}
                />
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "elip" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("elip")}
            >
                <Circle width={16} height={16} strokeWidth={2} />
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "line" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("line")}
            >
                <Minus width={16} height={16} strokeWidth={2} />
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "grab" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("grab")}
            >
                <Grab width={16} height={16} strokeWidth={2} />
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn} hover:!bg-primary/50 ${selectedTool === "cursor" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("cursor")}
            >
                <MousePointer  width={16} height={16} strokeWidth={2} />
            </Button>

            <Button
                variant="ghost"
                className={`${baseBtn}  hover:!bg-primary/50 ${selectedTool === "pencil" ? "bg-primary/50 " : ""
                    }`}
                onClick={() => select("pencil")}
            >
                <SquarePen width={16}  height={16} strokeWidth={2} />
            </Button>
        </div>
    );
}

export default Tools;
