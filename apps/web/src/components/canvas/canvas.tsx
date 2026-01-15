"use client"
import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../ui/button'
interface Props {
    socket: WebSocket | null,
    roomId: string,
    sharedKey: string
}
import Link from 'next/link'
import { Game } from '../draw/game'

import Tools from './tools'

import { AIAssistantSheet } from './ai-assitant-sheet'
export type Tool = "rect" | "elip" | "pencil" | "text" | "line" | "grab" | "cursor"


function Canvas({ socket, roomId, sharedKey }: Props) {
    const bgCanvasRef = useRef<HTMLCanvasElement>(null)
    const [selectedTool, setSelectedTool] = useState<Tool>("cursor")

    //for the user to grab
    const [panningStatus, setPanningStatus] = useState<boolean>(false);

    const [selectedShape, setSelectedShape] = useState<boolean>(false)
    const [game, setGame] = useState<Game>();
    const getCursorClass = (tool: Tool) => {
        switch (tool) {
            case "grab":
                if (panningStatus) return "cursor-grabbing";
                return "cursor-grab";
            case "cursor":
                if (selectedShape) return "cursor-move";
                return "cursor-default";
            default:
                return "cursor-crosshair";
        }
    };


    const handleToolChange = (tool: Tool) => {
        setSelectedTool(tool);
    };
    const handleGameToolChange = (tool: Tool) => {
        if (game) {
            game.setTool(tool);
        }
    };
    const handlePanChange = (status: boolean) => {
        setPanningStatus(status);
    };
    const handleSelectionChange = (status: boolean) => {
        setSelectedShape(status);
    };
    useEffect(() => {
        //for is it really pointing to the canvas or not 
        if (bgCanvasRef.current) {
            const game = new Game(roomId, socket, sharedKey, bgCanvasRef.current);
            setGame(game)
            // connecting thee ui with the game engine
            game.registerToolChangeCallback(handleToolChange);
            game.registerPanningCallback(handlePanChange);
            game.registerSelectingCallback(handleSelectionChange);
            const resizeCanvas = () => {
                const dpr = window.devicePixelRatio || 1;
                requestAnimationFrame(() => {
                    game.highDPI(dpr);
                    game.render();
                });
            };
            resizeCanvas();
            window.addEventListener("resize", resizeCanvas);
            return () => {
                window.removeEventListener("resize", resizeCanvas);
                game.destroyMouseHandlers();
            };
        }
    }, [roomId, socket, sharedKey, bgCanvasRef])
    return (
        <div
            className={`relative h-screen w-screen overflow-hidden ${getCursorClass(selectedTool)}`}
        >
            <canvas
                ref={bgCanvasRef}
                className='absolute top-0 bg-background left-0 w-full h-full z-0 overflow-hidden touch-none select-none'
            ></canvas>

            <div
                className={`absolute z-10 select-none 
        ${panningStatus ? "pointer-events-none" : "pointer-events-auto"}
       
        left-4 bottom-16 
    
        lg:left-auto lg:bottom-auto lg:right-4 lg:top-4`}
            >
                <Link href="/dashboard">
                    <Button
                        variant="outline"
                        className="h-12 px-4 bg-sidebar-accent rounded-xl flex items-center gap-2 hover:bg-primary/30 transition"
                    >
                        <ArrowLeft width={16} height={16} strokeWidth={2} />
                        <span className="text-sm font-medium font-outfit">Exit</span>
                    </Button>
                </Link>
            </div>

            <div
                className={`absolute left-1/2 transform -translate-x-1/2 z-10 ${panningStatus ? "pointer-events-none" : "pointer-events-auto"} select-none`}
            >
                <Tools
                    selectedTool={selectedTool}
                    setSelectedTool={handleToolChange}
                    roomId={roomId}
                    setGameTool={handleGameToolChange}
                />
            </div>

            <div
                className={`absolute right-4 sm:bottom-4 bottom-16 z-10 ${panningStatus ? "pointer-events-none" : "pointer-events-auto"
                    } select-none`}
            >
                <AIAssistantSheet game={ game} />
            </div>
        </div>
    )
}
export default Canvas