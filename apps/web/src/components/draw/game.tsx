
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


export class Game {

  private startX = 0;
  private startY = 0;

  private clicked: boolean;
  roomId: string;
  socket: WebSocket | null;
  sharedKey: string;
  canvas: HTMLCanvasElement;

  // canvas can`t draw anythign by itself so this is like engine which provides methods 
  private ctx: CanvasRenderingContext2D;


  //to know where canvas is on the screen like top right left bottom of the canvas
  private canvasRect: DOMRect;



  private dpr: number;

  //how much have u dragged the canvas 
  private panX: number;
  private panY: number;
  private scale: number;


  existingShape: Shape[] = [];


  private isSelecting: boolean;
  private selectedShape: Shape | null;
  private canvasBgColor: string;
  private canvasStrokeColor: string;
  private canvasStrokeWidth: number;
  private canvasFontType: string;
  private canvasFontColor: string;
  private isDrawing: boolean;
  private pencilCoords: Array<{ x: number, y: number }> = [];

  constructor(roomId: string,
    socket: WebSocket | null,
    sharedKey: string,
    canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.roomId = roomId;
    this.sharedKey = sharedKey;
    this.socket = socket;

    this.ctx = canvas.getContext('2d')!;
    this.dpr = window.devicePixelRatio || 1;

    this.existingShape = []
    this.panX = 0;
    this.panY = 0;
    this.scale = 1;
    this.clicked = false;

    this.selectedShape = null;
    this.isDrawing = false;

    this.canvasRect = canvas.getBoundingClientRect()


    this.isSelecting = false;

    this.canvasBgColor = "#121212";
    this.canvasStrokeColor = "white";
    this.canvasStrokeWidth = 3;
    this.canvasFontType = `20px "Finger Paint"`;
    this.canvasFontColor = "white";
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


  private isShapeVisible(shape: Shape): boolean {
    const margin = 50; // Extra margin for partially visible shapes
    const viewportLeft = -this.panX / this.scale - margin;
    const viewportTop = -this.panY / this.scale - margin;
    const viewportRight =
      viewportLeft + this.canvas.width / this.scale + margin;
    const viewportBottom =
      viewportTop + this.canvas.height / this.scale + margin;

    // Check bounds based on shape type
    switch (shape.type) {
      case "rect":
        return (
          shape.x < viewportRight &&
          shape.x + shape.width > viewportLeft &&
          shape.y < viewportBottom &&
          shape.y + shape.height > viewportTop
        );
      case "elip":
        return (
          shape.centerX - shape.radiusX < viewportRight &&
          shape.centerX + shape.radiusX > viewportLeft &&
          shape.centerY - shape.radiusY < viewportBottom &&
          shape.centerY + shape.radiusY > viewportTop
        );
      case "line":
        const minX = Math.min(shape.startX, shape.endX);
        const maxX = Math.max(shape.startX, shape.endX);
        const minY = Math.min(shape.startY, shape.endY);
        const maxY = Math.max(shape.startY, shape.endY);
        return (
          minX < viewportRight &&
          maxX > viewportLeft &&
          minY < viewportBottom &&
          maxY > viewportTop
        );
      case "pencil":
        return shape.pencilCoords.some(
          (coord) =>
            coord.x >= viewportLeft &&
            coord.x <= viewportRight &&
            coord.y >= viewportTop &&
            coord.y <= viewportBottom,
        );
      default:
        return true;
    }
  }



  draw(shape: Shape) {
    if (shape.type === 'rect') {
      this.ctx.beginPath();
      this.ctx.roundRect(shape.x, shape.y, shape.width, shape.height, [25]);
      this.ctx.stroke();
    } else if (shape.type === "elip") {
      this.ctx.beginPath();
      this.ctx.ellipse(
        shape.centerX,
        shape.centerY,
        Math.abs(shape.radiusX),
        Math.abs(shape.radiusY),
        0,
        0,
        2 * Math.PI,
      );
      this.ctx.stroke();
    } else if (shape.type === "line") {
      this.ctx.beginPath();
      this.ctx.moveTo(shape.startX, shape.startY);
      this.ctx.lineTo(shape.endX, shape.endY);
      this.ctx.closePath();
      this.ctx.stroke();
    } else if (shape.type === "text") {
      const fontSize = 20;

      const shapeArr = shape.content.split(/\r?\n/);
      for (let i = 0; i < shapeArr.length; i++) {
        this.ctx.fillText(
          shapeArr[i] ?? '',
          shape.x,
          shape.y + fontSize + 8 + i * 24,
        );
      }
    } else if (shape.type === "pencil") {
      if (shape.pencilCoords && shape.pencilCoords.length > 0) {
        this.ctx.beginPath();
        this.ctx.lineCap = "round";
        this.ctx.lineJoin = "round";


        type PencilCoord = {
          x: number;
          y: number;
        };
        const coords: PencilCoord[] = shape.pencilCoords! ?? [];
        if (!coords || coords.length === 0) return;



        if (coords && coords.length < 3) {
          // Not much points for quadratic curves
          this.ctx.moveTo(coords[0].x, coords[0].y);
          for (let i = 1; i < coords.length; i++) {
            this.ctx.lineTo(coords[i].x, coords[i].y);
          }
        } else {

          this.ctx.moveTo(coords[0].x, coords[0].y);

          for (let i = 1; i < coords.length - 1; i++) {
            const currentPoint = coords[i];
            const nextPoint = coords[i + 1];
            const endX = (currentPoint.x + nextPoint.x) / 2;
            const endY = (currentPoint.y + nextPoint.y) / 2;

            this.ctx.quadraticCurveTo(
              currentPoint.x,
              currentPoint.y,
              endX,
              endY,
            );
          }

          // Draw final segment
          const lastPoint = coords[coords.length - 1];
          this.ctx.lineTo(lastPoint.x, lastPoint.y);
        }

        this.ctx.stroke();
      }
    }
  }

  // canvas can`t adjust itself when anythign chanegs soo we have to clear the canvas and redraw everything over any changes 
  render = () => {

    // Save current canvas state
    this.ctx.save();

    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.setTransform(
      this.scale * this.dpr,
      0,
      0,
      this.scale * this.dpr,
      this.panX * this.dpr,
      this.panY * this.dpr
    )



    this.ctx.strokeStyle = this.canvasStrokeColor;
    this.ctx.lineWidth = this.canvasStrokeWidth;
    this.ctx.font = this.canvasFontType;
    this.ctx.fillStyle = this.canvasFontColor;

    this.existingShape.forEach((shape) => {
      if (this.isShapeVisible(shape)) {
        this.draw(shape)
      }
    })

    //if the shape is selected and user is in selecting mode than call that fun
    if (this.selectedShape && this.isSelecting) {
      this.selector(this.selectedShape);
    }

    this.ctx.restore();

  }


  selector = (shape: Shape) => {
    
  }

  getCanvasCoordinates = (clientX: number, clientY: number) => {

    //where did the user clicked inside the visible screen 
    return {
      x: clientX - this.canvasRect.left,
      y: clientY - this.canvasRect.top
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