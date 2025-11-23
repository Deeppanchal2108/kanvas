import React from "react";
import { Tool } from "./canvas";
import { Circle, Grab, PenLine, RectangleHorizontal, TextCursor } from "lucide-react";
import { Button } from "../ui/button";

function Tools({
    selectedTool,
    setSelectedTool,
    themeState,
    setGameTool,
}: {
    selectedTool: Tool;
    setSelectedTool: (s: Tool) => void;
    themeState: { value: string };
    setGameTool: (s: Tool) => void;
}) {
    return (
        <div
            className={`flex flex-row ${themeState.value === "w"
                    ? "bg-[#ffffff] shadow-[0_0_5px_rgba(0,0,0,0.25)]"
                    : "bg-[#232329]"
                } h-12 w-[320px] rounded-xl mt-4 text-center justify-around cursor-default px-1`}
        >
            <Button
                variant="ghost"
                onClick={() => {
                    setSelectedTool("rect");
                    setGameTool("rect");
                }}
                className="text-white"
            >
                <RectangleHorizontal
                    width={15}
                    height={15}
                    strokeWidth={themeState.value === "w" ? 1.7 : 2}
                />
            </Button>

            <Button
                variant="ghost"
                onClick={() => {
                    setSelectedTool("elip");
                    setGameTool("elip");
                }}
                className="text-white"
            >
                <Circle
                    width={15}
                    height={15}
                    strokeWidth={themeState.value === "w" ? 1.7 : 2}
                />
            </Button>
            <Button
                variant="ghost"
                onClick={() => {
                    setSelectedTool("line");
                    setGameTool("line");
                }}
                className="text-white"
            >
                <PenLine
                    width={15}
                    height={15}
                    strokeWidth={themeState.value === "w" ? 1.7 : 2}
                />
            </Button>

            
            <Button
                variant="ghost"
                onClick={() => {
                    setSelectedTool("grab");
                    setGameTool("grab");
                }}
                className="text-white"
            >
                <Grab
                    width={15}
                    height={15}
                    strokeWidth={themeState.value === "w" ? 1.7 : 2}
                />
            </Button>

            <Button
                variant="ghost"
                onClick={() => {
                    setSelectedTool("cursor");
                    setGameTool("cursor");
                }}
                className="text-white"
            >
                <TextCursor
                    width={15}
                    height={15}
                    strokeWidth={themeState.value === "w" ? 1.7 : 2}
                />
            </Button>


        </div>
    );
}

export default Tools;
