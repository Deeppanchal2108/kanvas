
export type Shape =
  | {
    type: "rect";
    x: number;
    y: number;
    width: number;
    height: number;
    id?: number;
  }
  | {
    type: "elip";
    centerX: number;
    centerY: number;
    radiusX: number;
    radiusY: number;
    id?: number;
  }
  | {
    type: "line";
    startX: number;
    startY: number;
    endX: number;
    endY: number;
    id?: number;
  }
  | {
    type: "pencil";
    pencilCoords: Array<{ x: number; y: number }>;
    id?: number;
  }
  | {
    type: "text";
    x: number;
    y: number;
    content: string;
    id?: number;
    width: number;
    nol: number | 1;
  }
  | {
    type: "cursor";
    id?: number;
  }
  | {
    type: "grab";
    id?: number;
  };


export class Game{

  private startX=0;
  private startY=0;

  private clicked: boolean;
  roomId: string;
  socket: WebSocket|null;
  sharedKey: string;
  canvas: HTMLCanvasElement;


  //to know where canvas is on the screen like top right left bottom of the canvas
  private canvasRect: DOMRect;


  //how much have u dragged the canvas 
  private panX: number;
  private panY: number;
  private scale: number;

  constructor(roomId: string,
    socket: WebSocket|null,
    sharedKey: string,
    canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.roomId = roomId;
    this.sharedKey = sharedKey;
    this.socket = socket;

    this.panX = 0;
    this.panY = 0;
    this.scale = 1;
    this.clicked = false;

    this.canvasRect=canvas.getBoundingClientRect()
  }



  updateCanvasRect = () => {
    const newRect = this.canvas.getBoundingClientRect();

    // Only update if there's a significant change to prevent unnecessary updates
    if (
      !this.canvasRect ||
      Math.abs(newRect.left - this.canvasRect.left) > 1 ||
      Math.abs(newRect.top - this.canvasRect.top) > 1 ||
      Math.abs(newRect.width - this.canvasRect.width) > 1 ||
      Math.abs(newRect.height - this.canvasRect.height) > 1
    ) {
      this.canvasRect = newRect;
    }
  };


  getCanvasCoordinates = (clientX: number, clientY: number) => {
    
    //where did the user clicked inside the visible screen 
    return {
      x: clientX - this.canvasRect.left,
      y : clientY- this.canvasRect.right
    }
  }




  getActualCoord = (screenX: number, screenY: number) => {
  
    const canvasCoords = this.getCanvasCoordinates(screenX, screenY);
    //the real position in canvas wrt everythign
    return {
      x: (canvasCoords.x - this.panX) / this.scale,
      y: (canvasCoords.y - this.panY) / this.scale,
    };
  }


  pointDownHandler = (e: PointerEvent) => {

    this.updateCanvasRect()

    this.clicked = true;
    const wordCoordinates = this.getActualCoord(e.clientX, e.clientY);
    this.startX = wordCoordinates.x;
    this.startY = wordCoordinates.y;
  }
}