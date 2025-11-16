"use client"
import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
interface Props{
    socket: WebSocket|null,
    roomId: string,
    sharedKey: string
}
import { Game } from '../draw/game'

export type Tool ="rect"| "elip"|"pencil"|"text"|"line"|"grab"|"cursor"


function Canvas({ socket, roomId, sharedKey }: Props) {
    
    const bgCanvasRef = useRef<HTMLCanvasElement>(null)
    const [selectedTool, setSelectedTool] = useState<Tool>("cursor")
    

    //for the user to grab
    const [panning, setPanning] = useState<boolean>(false);

    const [selectedShape, setSelectedShape] = useState<boolean>(false)

    const [game, setGame] = useState<Game>();

    const handleToolChange = (tool: Tool) => {
        setSelectedTool(tool);
    };

    const handleGameToolChange = (tool: Tool) => {
        if (game) {
            game.setTool(tool);
        }
    };

    const handlePanChange = (status: boolean) => {
        setPanning(status);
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
    },[roomId, socket, sharedKey, bgCanvasRef])
    
  return (
    <div>

          <canvas
              ref={bgCanvasRef}
              className='absolute top-0 left-0 w-full h-full z-0 overflow-hidden touch-none select-none'
          ></canvas>
      
    </div>
  )
}

export default Canvas
