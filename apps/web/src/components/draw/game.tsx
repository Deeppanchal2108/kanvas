import { Tool } from "../canvas/canvas";
import { getExistingShape } from "./http";
import { TextBox } from "./text";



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
    nol: number;
    
  }
  | {
    type: "cursor";
    id?: number;  }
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

  isWriting: boolean;

  // canvas can`t draw anythign by itself so this is like engine which provides methods 
  private ctx: CanvasRenderingContext2D;


  //to know where canvas is on the screen like top right left bottom of the canvas
  private canvasRect: DOMRect;



  private dpr: number;

  //how much have u dragged the canvas 
  private panX: number;
  private panY: number;
  private scale: number;

  private clipboard: Shape | null;
  private isLocked: boolean;

  private savePanTimeout: number | undefined;

  onSelectChange: ((status: boolean) => void) | null = null;
  private saveScaleTimeout: number | undefined;
  existingShape: Shape[] = [];
  onToolChange: ((tool: Tool) => void) | null = null;
  onPanChange: ((status: boolean) => void) | null = null;


  isSelecting: boolean;
  selectedShape: Shape | null;
  private canvasBgColor: string;
  private canvasStrokeColor: string;
  private lastScale: number;
  private canvasSelectorStroke: string;

  detectedShape: Shape | null;
  activeTextBox: TextBox | undefined;
  private canvasSelectorStrokeWidth: number;
  private canvasStrokeWidth: number;
  private canvasFontType: string;
  private canvasFontColor: string;
  private selectedTool = "grab";
  private isDrawing: boolean;
  private pencilCoords: Array<{ x: number, y: number }> = [];

  private liveMouseX;
  private liveMouseY;

  private minScale: number = 0.3;
  private maxScale: number = 10;


  private isDark: boolean;

  private canvasPreviewStrokeColor: string;
  private canvasPreviewStrokeWidth: number;

  private canvasFontSize: number;
  private canvasFontVerticalOffset: number;
  private lastMouseX = 0;
  private lastMouseY = 0;
  private lastMouseShapeX = 0;
  private lastMouseShapeY = 0;


  private lastSavedPan: { x: number; y: number } = { x: 0, y: 0 };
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
    this.clipboard = null;

    this.detectedShape = null;

    this.canvasSelectorStroke = "oklch(0.7162 0.1597 290.3962)";
    this.canvasSelectorStrokeWidth = 1.5;

    this.liveMouseX = 0;
    this.liveMouseY = 0;
    this.isWriting = false;
    this.canvasFontSize = 40;
    this.canvasFontVerticalOffset = 8;

    this.existingShape = []
    this.panX = 0;
    this.panY = 0;
    this.scale = 1;
    this.isLocked = false
    this.clicked = false;

    this.selectedShape = null;
    this.isDrawing = false;

    this.canvasRect = canvas.getBoundingClientRect()


    this.isSelecting = false;


    this.isDark = document.documentElement.classList.contains("dark");

    if (this.isDark) {
      
      this.canvasPreviewStrokeColor = "oklch(0.7162 0.1597 290.3962)"; 
      this.canvasPreviewStrokeWidth = 3;

      this.canvasBgColor = "oklch(0.1800 0 0)"; 
      this.canvasStrokeColor = "oklch(0.9185 0.0257 285.8834)"; 
      this.canvasStrokeWidth = 5;
      this.canvasFontType =
        `"Patrick Hand",
   "Caveat",
   "Finger Paint",
   cursive`;

      this.canvasFontColor = "oklch(0.9185 0.0257 285.8834)"; 
    } else {
    
      this.canvasPreviewStrokeColor = "oklch(0.5417 0.1790 288.0332)";
      this.canvasPreviewStrokeWidth = 3;

      this.canvasBgColor = "oklch(0.9730 0.0133 286.1503)"; 
      this.canvasStrokeColor = "oklch(0.1743 0.0227 283.7998)"; 
      this.canvasStrokeWidth = 5;

      this.canvasFontType =
        `"Patrick Hand",
   "Caveat",
   "Finger Paint",
   cursive`;

      this.canvasFontColor = "oklch(0.1743 0.0227 283.7998)"; 
    }


    this.lastScale = this.scale = Number(localStorage.getItem("scale")) || 1;
    this.lastSavedPan.x = this.panX = Number(localStorage.getItem("px")) || 0;
    this.lastSavedPan.y = this.panY = Number(localStorage.getItem("py")) || 0;


    this.initialize();
    this.initHandlers();
    this.initMouseHandlers();
    this.initZoomHandlers();
  }





  savePanCoords = () => {
    if (this.panX !== this.lastSavedPan.x || this.panY !== this.lastSavedPan.y) {

      clearTimeout(this.savePanTimeout);
      this.savePanTimeout = window.setTimeout(() => {
        localStorage.setItem("px", String(this.panX));
        localStorage.setItem("py", String(this.panY));
      }, 300)
      this.lastSavedPan.x = this.panX;
      this.lastSavedPan.y = this.panY
    }
  }

  saveScale = () => {
    if (this.scale !== this.lastScale) {
      clearTimeout(this.saveScaleTimeout);
      this.saveScaleTimeout = window.setTimeout(() => {
        localStorage.setItem("scale", String(this.scale));

      }, 300)

      this.lastScale = this.scale
    }
  }


  async initialize() {

    try {
      this.existingShape = await getExistingShape(this.roomId, this.sharedKey);
      if (this.onToolChange) {
        this.onToolChange("grab");
      }

    } catch (err) {
      this
        .existingShape = [];
    }
    this.render()



  }

  initHandlers() {
    if (this.socket) {
      this.socket.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.type === "self") {
          const chatid = msg.chatId;
          this.panX = Number(localStorage.getItem("px")) || 0;
          this.panY = Number(localStorage.getItem("py")) || 0;
          this.scale = Number(localStorage.getItem("scale")) || 1;
          const parsedShape: Shape = JSON.parse(msg.message);
          const newShape: Shape = { ...parsedShape, id: chatid };
          this.detectedShape = newShape;
          this.selectedShape = newShape;
          this.isSelecting = true;
          this.existingShape.push(newShape);
          this.render();
        } else if (msg.type === "chat_insert") {

          const chatid = msg.chatId;
          this.panX = Number(localStorage.getItem("px")) || 0;
          this.panY = Number(localStorage.getItem("py")) || 0;
          this.scale = Number(localStorage.getItem("scale")) || 1;

          const parsedShape: Shape = JSON.parse(msg.message);
          const newShape: Shape = { ...parsedShape, id: chatid };

          this.existingShape.push(newShape);

          this.render();
        } else if (msg.type === 'chat_update') {
          this.panX = Number(localStorage.getItem("px")) || 0;
          this.panY = Number(localStorage.getItem("py")) || 0;
          this.scale = Number(localStorage.getItem("scale")) || 1;
          const newShape: Shape = JSON.parse(msg.message);
          const chatId = msg.chatId;
          const finalShape = { ...newShape, id: chatId };

          this.existingShape = this.existingShape.filter(
            (shape) => shape.id !== chatId,
          );
          this.existingShape.push(finalShape);

          this.render();

        } else if (msg.type === 'chat_delete') {
          const chatId = msg.chatId;
          this.existingShape = this.existingShape.filter(
            (shape) => shape.id !== chatId,
          );
          this.render();
        }
      }
    }

  }

  initMouseHandlers() {
    this.canvas.addEventListener("dblclick", this.doubleClickHandler)
  
    this.canvas.addEventListener("pointerdown", this.pointDownHandler)
    window.addEventListener("pointermove", this.pointMoveHandler)
    window.addEventListener("pointerup", this.pointUpHandler)
    window.addEventListener("keydown", this.keyDownHandler)
    
  }


  initZoomHandlers() {
    this.canvas.addEventListener("wheel", this.wheelHandler, {
      passive: false,
    });
    document.addEventListener("wheel", this.preventBrowserZoom, {
      passive: false,
    });
  }


  wheelHandler = (e: WheelEvent) => {
    e.preventDefault();

    const zoomIntensity = 0.09;
    // determine scroll up or down 
    const wheel = e.deltaY < 0 ? 1 : -1;
    const zoom = Math.exp(wheel * zoomIntensity);
    this.updateCanvasRect();

    // mouse coords relative to the canvas
    const mouseCanvasPos = this.getCanvasCoordinates(e.clientX, e.clientY);

    // Calculate world position before zoom
    const worldPosBefore = {
      x: (mouseCanvasPos.x - this.panX) / this.scale,
      y: (mouseCanvasPos.y - this.panY) / this.scale,
    };

    // apply zoom in this range
    const newScale = this.scale * zoom;
    if (newScale >= this.minScale && newScale <= this.maxScale) {
      this.scale = newScale;

      // Calculate the new pan position to keep the mouse position fixed
      this.panX = mouseCanvasPos.x - worldPosBefore.x * this.scale;
      this.panY = mouseCanvasPos.y - worldPosBefore.y * this.scale;
      this.savePanCoords();
      this.saveScale();
      this.render();
    }
  };

  preventBrowserZoom = (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  };

  registerToolChangeCallback(callback: (tool: Tool) => void) {
    this.onToolChange = callback;
  }

  registerPanningCallback(callback: (status: boolean) => void) {
    this.onPanChange = callback;
  }

  registerSelectingCallback(callback: (status: boolean) => void) {
    this.onSelectChange = callback;
  }



  destroyMouseHandlers() {
    this.canvas.removeEventListener("pointerdown", this.pointDownHandler);
    window.removeEventListener("pointerup", this.pointUpHandler);
    window.removeEventListener("pointermove", this.pointMoveHandler);
    this.canvas.removeEventListener("wheel", this.wheelHandler, {
      passive: false,
    } as AddEventListenerOptions);
    document.removeEventListener("wheel", this.preventBrowserZoom, {
      passive: false,
    } as AddEventListenerOptions);

    this.canvas.removeEventListener("dblclick", this.doubleClickHandler);
    window.removeEventListener("keydown", this.keyDownHandler);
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


  highDPI(dpr: number) {
    // Get the canvas size on screen
    const rect = this.canvas.getBoundingClientRect();

    // Store the device pixel ratio
    this.dpr = dpr;

    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;

    this.updateCanvasRect();
  }

  setTool(tool: Tool) {

    this.selectedTool = tool;

    // clear any other ongoing drawing
    this.isDrawing = false;
    this.clicked = false;
    this.pencilCoords = [];
    this.selectedShape = null;

    // force canvas upadte
    this.updateCanvasRect();

    // clear and redraw canvas
    this.render();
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
     
      const fontSize = this.canvasFontSize;
      const lineHeight = 1.2 * fontSize;
      const offset = this.canvasFontVerticalOffset;

      const lines = shape.content.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        this.ctx.fillText(
          lines[i]!,
          shape.x,
          shape.y + fontSize + offset + i * lineHeight,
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
        const coords: PencilCoord[] = shape.pencilCoords;
        if (!coords || coords.length === 0) return;




        if (coords && coords.length < 3) {
          // Not much points for quadratic curves
          if (coords[0]) {
            this.ctx.moveTo(coords[0].x, coords[0].y);
          }

          for (let i = 1; i < coords.length; i++) {
            const pt = coords[i];
            if (!pt) continue;

            this.ctx.lineTo(pt.x, pt.y);
          }

        } else {

          if (coords[0]) {
            this.ctx.moveTo(coords[0].x, coords[0].y);
          }

          for (let i = 1; i < coords.length - 1; i++) {
            const currentPoint = coords[i];
            const nextPoint = coords[i + 1];

            if (!currentPoint) continue;
            if (!nextPoint) continue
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
          if (lastPoint) {

            this.ctx.lineTo(lastPoint.x, lastPoint.y);
          }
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

    
    this.ctx.fillStyle = this.canvasBgColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);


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
    this.ctx.font = `${this.canvasFontSize}px ${this.canvasFontType}`;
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

  getCanvasCoordinates = (clientX: number, clientY: number) => {

    //where did the user clicked inside the visible screen 
    return {
      x: clientX - this.canvasRect.left,
      y: clientY - this.canvasRect.top
    }
  }

  selector = (shape: Shape) => {
    this.ctx.save();
    this.ctx.strokeStyle = this.canvasSelectorStroke;
    this.ctx.lineWidth = this.canvasSelectorStrokeWidth / this.scale;
    if (shape.type === "rect") {
      const X = shape.x;
      const Y = shape.y;
      const H = shape.height;
      const W = shape.width;
      this.selectorShape(X, Y, W, H);
    } else if (shape.type === "elip") {
      const X = shape.centerX - shape.radiusX;
      const Y = shape.centerY - shape.radiusY;
      const W = 2 * shape.radiusX;
      const H = 2 * shape.radiusY;
      this.selectorShape(X, Y, W, H);
    } else if (shape.type === "line") {
      const sx = shape.startX;
      const sy = shape.startY;
      const ex = shape.endX;
      const ey = shape.endY;

      if (sx < ex && sy < ey) {
        const X = sx;
        const Y = sy;
        const W = ex - sx;
        const H = ey - sy;
        this.selectorShape(X, Y, W, H);
      } else if (ex < sx && ey < sy) {
        const X = ex;
        const Y = ey;
        const W = sx - ex;
        const H = sy - ey;
        this.selectorShape(X, Y, W, H);
      } else if (sx == ex && sy < ey) {
        const X = sx - 2;
        const Y = sy;
        const W = 4;
        const H = ey - sy;
        this.selectorShape(X, Y, W, H);
      } else if (sx == ex && ey < sy) {
        const X = ex - 2;
        const Y = ey;
        const W = 4;
        const H = sy - ey;
        this.selectorShape(X, Y, W, H);
      } else if (sx < ex && ey < sy) {
        const X = sx;
        const Y = ey;
        const W = ex - sx;
        const H = sy - ey;
        this.selectorShape(X, Y, W, H);
      } else if (ex < sx && sy < ey) {
        const X = ex;
        const Y = sy;
        const W = sx - ex;
        const H = ey - sy;
        this.selectorShape(X, Y, W, H);
      } else if (sx < ex && sy == ey) {
        const X = sx;
        const Y = sy - 2;
        const W = ex - sx;
        const H = 4;
        this.selectorShape(X, Y, W, H);
      } else if (ex < sx && sy == ey) {
        const X = ex;
        const Y = ey - 2;
        const W = sx - ex;
        const H = 4;
        this.selectorShape(X, Y, W, H);
      }
    }
    
    
    else if (shape.type === "text") {
      const fontSize = this.canvasFontSize;
      const lineHeight = 1.2 * fontSize;
      const offset = this.canvasFontVerticalOffset;
      const X = shape.x;
      const Y = shape.y + offset;
      const W = shape.width || 150;
      const H = shape.nol * lineHeight + offset;
      this.selectorShape(X, Y, W, H);
    }
    else if (shape.type === "pencil") {
      const len = shape.pencilCoords.length;
      const first = shape.pencilCoords[0];


      let lx = 0;
      let ly = 0;
      let hx = 0;
      let hy = 0;
      if (first) {
        lx = first.x;
        ly = first.y;
        hx = first.x;
        hy = first.y;
      }

      for (let i = 0; i < len; i++) {
        const pt = shape.pencilCoords[i];
        if (!pt) continue;

        const x = pt.x;
        const y = pt.y;

        hx = Math.max(hx, x);
        hy = Math.max(hy, y);
        lx = Math.min(lx, x);
        ly = Math.min(ly, y);
      }

      const X = lx;
      const Y = ly;
      const W = hx - lx;
      const H = hy - ly;
      this.selectorShape(X, Y, W, H);
    }
    this.ctx.restore();
  };

  selectorShape = (X: number, Y: number, W: number, H: number) => {
    const P = 8 / this.scale;
    const sqr = 8 / this.scale;

    this.ctx.beginPath();


    //circle on the top in center
    this.ctx.ellipse(
      (2 * X + W) / 2,
      Y - 3 * P,
      4 / this.scale,
      4 / this.scale,
      0,
      0,
      2 * Math.PI,
    );

    // four-sqaures
    this.ctx.roundRect(X - P - sqr / 2, Y - P - sqr / 2, sqr, sqr, [
      2.15 / this.scale,
    ]); // top-left sqaure
    this.ctx.roundRect(X - P - sqr / 2, Y + H + P - sqr / 2, sqr, sqr, [
      2.15 / this.scale,
    ]); //bottom-left sqaure
    this.ctx.roundRect(X + W + P - sqr / 2, Y - P - sqr / 2, sqr, sqr, [
      2.15 / this.scale,
    ]); // top-right sqaure
    this.ctx.roundRect(X + W + P - sqr / 2, Y + H + P - sqr / 2, sqr, sqr, [
      2.15 / this.scale,
    ]); // bottom-right sqaure

    // left-line
    this.ctx.moveTo(X - P, Y - P + sqr / 2);
    this.ctx.lineTo(X - P, Y + H + P - sqr / 2);

    // top-line
    this.ctx.moveTo(X - P + sqr / 2, Y - P);
    this.ctx.lineTo(X + W + P - sqr / 2, Y - P);

    // right-line
    this.ctx.moveTo(X + W + P, Y - P + sqr / 2);
    this.ctx.lineTo(X + W + P, Y + H + P - sqr / 2);

    // bottom-line
    this.ctx.moveTo(X - P + sqr / 2, Y + H + P);
    this.ctx.lineTo(X + W + P - sqr / 2, Y + H + P);
    this.ctx.closePath();
    this.ctx.stroke();
  };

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

    if (this.selectedTool === "cursor") {

      const shapeOnClick = this.currentElement(wordCoordinates.x, wordCoordinates.y);
      if (shapeOnClick) {
        this.detectedShape = shapeOnClick;
        this.selectedShape = shapeOnClick;
        this.isSelecting = true;
        const screenCoords = this.getCanvasCoordinates(e.clientX, e.clientY);
        this.lastMouseShapeX = screenCoords.x;
        this.lastMouseShapeY = screenCoords.y;
      } else {
        this.detectedShape = null;
        this.selectedShape = null;
        this.isSelecting = false;

      }


      this.render();
    }

    if (this.onPanChange) {
      this.onPanChange(true);
    }


    if (this.selectedTool === "grab") {

      const canvasCoords = this.getCanvasCoordinates(e.clientX, e.clientY);
      this.lastMouseX = canvasCoords.x;
      this.lastMouseY = canvasCoords.y;

    }

    if (this.selectedTool === 'pencil') {
      this.isDrawing = true;
      this.pencilCoords = [{ x: wordCoordinates.x, y: wordCoordinates.y }];
    }



  }


  currentElement(x: number, y: number) {


    for (let i = this.existingShape.length - 1; i >= 0; i--) {
      const shape = this.existingShape[i];
      if (!shape) continue;
      if (this.validate(shape, x, y)) {
        return shape;
      }
    }
    return null;


  }

  validate(shape: Shape, x: number, y: number) {
    if (shape.type === 'rect') {

      const x1 = shape.x;
      const y1 = shape.y;
      const x2 = shape.x + shape.width;
      const y2 = shape.y + shape.height;



      //   (x1, y1)----------- (x2, y1)
      //     |                      |
      //     |                      |
      //     (x1, y2)----------- (x2, y2)

      const tolerance = 10 / this.scale;
      // tolerance ratio changes with scale

      const left =
        y >= y1 && y <= y2 &&
        Math.abs(x - x1) <= tolerance;
      const right = y >= y1 && y <= y2 && Math.abs(x - x2) <= tolerance;
      const top = x >= x1 && x <= x2 && Math.abs(y - y1) <= tolerance;
      const bottom = x >= x1 && x <= x2 && Math.abs(y - y2) <= tolerance;

      return left || right || top || bottom;
    }
    else if (shape.type === 'elip') {
      const centerX = shape.centerX;
      const centerY = shape.centerY;
      const radiusX = shape.radiusX;
      const radiusY = shape.radiusY;


      const p = ((x - centerX) * (x - centerX)) / (radiusX * radiusX) + ((y - centerY) * (y - centerY)) / (radiusY * radiusY);
      // if p is approximately 1 then its on the border of ellipse
      const tolerance = 0.1 / this.scale

      return Math.abs(p - 1) <= tolerance;

    } else if (shape.type === 'line') {

      return this.lineValidate(x, y, shape.startX, shape.startY, shape.endX, shape.endY);
    }
    else if (shape.type === "text") {
      const textWidth = shape.width || 150;
      const nol = shape.nol || 1;
      const offset = this.canvasFontVerticalOffset;
      const lineHeight = 1.2 * this.canvasFontSize;

      // tolerance in pixels
      const tol = 12 / this.scale;

      const sx = shape.x - tol;
      const sy = shape.y + offset - tol;
      const ex = shape.x + textWidth + tol;
      const ey = shape.y + nol * lineHeight + offset + tol;

      return sx <= x && x <= ex && sy <= y && y <= ey;
    } else if (shape.type === 'pencil') {
      //loop through all and call line validate for each alernate point
      const len = shape.pencilCoords.length;

      for (let i = 1; i < len; i++) {
        const prev = shape.pencilCoords[i - 1];
        const curr = shape.pencilCoords[i];
        if (!prev || !curr) continue;
        const xi = prev.x;
        const yi = prev.y;
        const xf = curr.x;
        const yf = curr.y;
        if (this.lineValidate(x, y, xi, yi, xf, yf)) {
          return true;
        }
      }
      return false;
    }
    else {
      return false;
    }


  }


  lineValidate(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {

    const dx = x2 - x1;
    const dy = y2 - y1;

    const length = Math.hypot(dx, dy);
    //means line is a dot can`t select 
    if (length === 0) return false;




    const cross = dy * (px - x1) - dx * (py - y1);
    const distToLine = Math.abs(cross) / length;


    const tolerance = 10 / this.scale;
    if (distToLine > tolerance) return false;

    const withinX =
      px >= Math.min(x1, x2) - tolerance && px <= Math.max(x1, x2) + tolerance;
    const withinY =
      py >= Math.min(y1, y2) - tolerance && py <= Math.max(y1, y2) + tolerance;

    return withinX && withinY;

  }

  drawPreview(
    start: { x: number; y: number },
    end: { x: number; y: number },
  ) {
    const width = end.x - start
      .x;
    const height = end.y - start.y;

    if (this.selectedTool === "rect") {
      this.ctx.beginPath();
      this.ctx.roundRect(start.x, start.y, width, height, [25]);
      this.ctx.stroke();
    } else if (this.selectedTool === "elip") {
      const centerX = (start.x + end.x) / 2;
      const centerY = (start.y + end.y) / 2;
      const radiusX = Math.abs(width / 2);
      const radiusY = Math.abs(height / 2);
      this.ctx.beginPath();
      this.ctx.ellipse(
        centerX,
        centerY,
        radiusX,
        radiusY,
        0,
        0,
        2 * Math.PI,
      );
      this.ctx.stroke();
    } else if (this.selectedTool === "line") {
      this.ctx.beginPath();
      this.ctx.moveTo(start.x, start.y);
      this.ctx.lineTo(end.x, end.y);
      this.ctx.stroke();
    }
  }

  pointMoveHandler = (e: PointerEvent) => {
    const worldCoords = this.getActualCoord(e.clientX, e.clientY);
    const screenCoords = this.getCanvasCoordinates(e.clientX, e.clientY);



    if (!this.clicked) {
      this.liveMouseX = worldCoords.x;
      this.liveMouseY = worldCoords.y;
      if (this.selectedTool === "cursor") {
        const worldCoords = this.getActualCoord(e.clientX, e.clientY);
        const shape = this.currentElement(worldCoords.x, worldCoords.y);

        if (shape!) {
          if (this.onSelectChange) {
            this.onSelectChange(true);
          }
          return;
        }

        if (this.onSelectChange) {
          this.onSelectChange(false);
        }
      }
      return;
    }


    if (this.selectedTool === "cursor" &&
      this.isSelecting &&
      this.selectedShape) {

      // how much users moves the mousse 
      const moveX = screenCoords.x - this.lastMouseShapeX;
      const moveY = screenCoords.y - this.lastMouseShapeY;

      // update last mouse position
      this.lastMouseShapeX = screenCoords.x;
      this.lastMouseShapeY = screenCoords.y;


      const worldMoveX = moveX / this.scale;
      const worldMoveY = moveY / this.scale;

      this.existingShape = this.existingShape.filter(
        (shape) => shape.id !== this.selectedShape?.id,

      );

      if (this.selectedShape?.type === "rect") {
        const newShape = { ...this.selectedShape };
        newShape.x += worldMoveX;
        newShape.y += worldMoveY;
        this.selectedShape = newShape;
        this.existingShape.push(newShape);
      } else if (this.selectedShape.type === "elip") {
        const newShape = { ...this.selectedShape };
        newShape.centerX += worldMoveX;
        newShape.centerY += worldMoveY;
        this.selectedShape = newShape;
        this.existingShape.push(newShape);
      } else if (this.selectedShape.type === "line") {
        const newShape = { ...this.selectedShape };
        newShape.startX += worldMoveX;
        newShape.startY += worldMoveY;
        newShape.endX += worldMoveX;
        newShape.endY += worldMoveY;
        this.selectedShape = newShape;
        this.existingShape.push(newShape);
      } else if (this.selectedShape.type === "pencil") {
        const newShape = {
          ...this.selectedShape,
          pencilCoords: this.selectedShape.pencilCoords.map((p) => ({ ...p })),
        };
        let len = newShape.pencilCoords.length;
        for (let i = 0; i < len; i++) {

          const coord = newShape.pencilCoords[i];
          if (!coord) continue;
          coord.x += worldMoveX;
          coord.y += worldMoveY;

          newShape.pencilCoords[i] = coord;
        }
        this.selectedShape = newShape;
        this.existingShape.push(newShape);
      } else if (this.selectedShape.type === "text") {
        const newShape = { ...this.selectedShape };
        newShape.x += worldMoveX;
        newShape.y += worldMoveY;
        this.selectedShape = newShape;
        this.existingShape.push(newShape);
      }

      this.render();
    } else if (this.selectedTool === "pencil") {
      if (this.isDrawing) {
        const newPoint = { x: worldCoords.x, y: worldCoords.y };
        this.pencilCoords.push(newPoint);

        if (this.pencilCoords.length > 1) {
          const lastIndex = this.pencilCoords.length - 1;
          const prevPoint = this.pencilCoords[lastIndex - 1];

          if (prevPoint === undefined) return;

          this.ctx.save();
          this.ctx.setTransform(
            this.scale * this.dpr,
            0,
            0,
            this.scale * this.dpr,
            this.panX * this.dpr,
            this.panY * this.dpr,
          );

          this.ctx.beginPath();
          this.ctx.strokeStyle = this.canvasPreviewStrokeColor;
          this.ctx.lineWidth = this.canvasPreviewStrokeWidth;
          this.ctx.lineCap = "round";
          this.ctx.lineJoin = "round";
          this.ctx.moveTo(prevPoint.x, prevPoint.y);
          this.ctx.lineTo(newPoint.x, newPoint.y);
          this.ctx.stroke();

          this.ctx.restore();
        }
      }
    } else if (this.selectedTool === 'grab') {
      const deltaX = screenCoords.x - this.lastMouseX;
      const deltaY = screenCoords.y - this.lastMouseY;

      this.panX += deltaX;
      this.panY += deltaY;

      this.lastMouseX = screenCoords.x;
      this.lastMouseY = screenCoords.y;

      this.render();
    } else {

      this.render()

      this.ctx.save();
      this.ctx.strokeStyle = this.canvasPreviewStrokeColor;
      this.ctx.lineWidth = this.canvasPreviewStrokeWidth;
      this.ctx.setTransform(
        this.scale * this.dpr,
        0,
        0,
        this.scale * this.dpr,
        this.panX * this.dpr,
        this.panY * this.dpr,
      );
      this.drawPreview(
        { x: this.startX, y: this.startY },
        { x: worldCoords.x, y: worldCoords.y },
      );
      this.ctx.restore();
    }
  }


  pointUpHandler = (e: PointerEvent) => {
    if (!this.clicked) return;
    this.clicked = false;


    const worldCoords = this.getActualCoord(e.clientX, e.clientY);
    const width = worldCoords.x - this.startX;
    const height = worldCoords.y - this.startY;
    this.liveMouseX = worldCoords.x;
    this.liveMouseY = worldCoords.y;


    let shape: Shape | null = null;;


    if (this.selectedTool === 'rect') {

      // now checks if its actually exists

      if (Math.abs(width) > 1 && Math.abs(height) > 1) {
        shape = {
          type: "rect",
          x: Math.min(this.startX, worldCoords.x),
          y: Math.min(this.startY, worldCoords.y),
          width: Math.abs(width),
          height: Math.abs(height),
        }
      }
    } else if (this.selectedTool === 'elip') {
      if (Math.abs(width) > 1 && Math.abs(height) > 1) {
        shape = {
          type: "elip",
          centerX: (this.startX + worldCoords.x) / 2,
          centerY: (this.startY + worldCoords.y) / 2,
          radiusX: Math.abs(width / 2),
          radiusY: Math.abs(height / 2),
        }
      }
    }
    else if (this.selectedTool === "text") {
      this.activeTextBox = new TextBox(
        e.clientX,
        e.clientY,
        worldCoords.x,
        worldCoords.y,
        this.ctx,
        this.scale,
        this,
        "#ffffff",
        3,
        40,
        this.dpr,
      );
      return;
    }
      
    else if (this.selectedTool === 'line') {

      const distance = Math.sqrt(width * width + height * height);
      if (distance > 1) {
        shape = {
          type: "line",
          startX: this.startX,
          startY: this.startY,
          endX: worldCoords.x,
          endY: worldCoords.y
        }
      }
    }
    else if (this.selectedTool === "pencil") {
      if (this.isDrawing) {
        this.isDrawing = false;

        if (this.pencilCoords.length === 1) {

          const firstPoint = this.pencilCoords[0];
          if (!firstPoint) return;
          this.pencilCoords.push({
            x: firstPoint.x + 0.1,
            y: firstPoint.y + 0.1,
          });
        }

        shape = {
          type: "pencil",
          pencilCoords: [...this.pencilCoords],
        };
      }
    }
    else if (this.selectedTool === "grab") {
      this.savePanCoords();
      this.saveScale();
    }
    else if (
      this.selectedTool === "cursor" &&
      this.selectedShape &&
      this.detectedShape
    ) {
      if (this.difference(this.selectedShape, this.detectedShape)) {
        this.isSelecting = false;
        this.socket?.send(
          JSON.stringify({
            type: "chat_update",
            message: JSON.stringify(this.selectedShape),
            sharedKey: this.sharedKey,
            roomId: this.roomId,
            chatId: this.selectedShape?.id,
          }),
        );
      }
    }




    if (shape) {
      //this.existingShapes.push(shape);
      this.socket?.send(
        JSON.stringify({
          type: "chat_insert",
          message: JSON.stringify(shape),
          roomId: this.roomId,
        }),
      );

      this.setTool("cursor");

      if (this.onToolChange) {
        this.onToolChange("cursor");
      }
    }

    if (this.onPanChange) {
      this.onPanChange(false);
    }
  }




  doubleClickHandler = (e: MouseEvent) => {
    if (this.selectedTool === "cursor" && !this.isSelecting && !this.isWriting) {

      this.selectedTool = "text";
      this.onToolChange?.("text"); 

      const worldCoords = this.getActualCoord(e.clientX, e.clientY);
      this.activeTextBox = new TextBox(
        e.clientX,
        e.clientY,
        worldCoords.x,
        worldCoords.y,
        this.ctx,
        this.scale,
        this,
        "#ffffff",
        3,
        80,
      
        this.dpr,
      );
    }
  };
  difference(s1: Shape, s2: Shape) {
    //means if the shape is same shape or not 
    if (s1.id === s2.id) {
      if (s1.type === "rect" && s2.type === "rect") {
        return (
          s1.height !== s2.height ||
          s1.width !== s2.width ||
          s1.x !== s2.x ||
          s1.y !== s2.y
        );
      } else if (s1.type === "elip" && s2.type === "elip") {
        return (
          s1.centerX !== s2.centerX ||
          s1.centerY !== s2.centerY ||
          s1.radiusX !== s2.radiusX ||
          s1.radiusY !== s2.radiusY
        );
      } else if (s1.type === "line" && s2.type === "line") {
        return (
          s1.startX !== s2.startX ||
          s1.endX !== s2.endX ||
          s1.startY !== s2.startY ||
          s1.endY !== s2.endY
        );
      } else if (s1.type === "pencil" && s2.type === "pencil") {
        if (s1.pencilCoords.length !== s2.pencilCoords.length) return true;
        const s1P = s1.pencilCoords[0];
        const s2P = s2.pencilCoords[0];
        if (s1P === undefined || s2P === undefined) return false;
        if (s1P.x !== s2P.x ||
          s1P.y !== s2P.y) {
          return true
        } else {
          return false;
        }
      } else if (s1.type === "text" && s2.type === "text") {
        return (
          s1.content !== s2.content ||
          s1.nol !== s2.nol ||
          s1.width !== s2.width ||
          s1.x !== s2.x ||
          s1.y !== s2.y
        );
      }
    } else {
      return false;
    }

  }

  keyDownHandler = (e: KeyboardEvent) => {
    if (!this.isWriting) {
      if (e.key === "1") {
        this.setTool("rect");
        if (this.onToolChange) {
          this.onToolChange("rect");
        }
      } else if (e.key === "2") {
        this.setTool("elip");
        if (this.onToolChange) {
          this.onToolChange("elip");
        }
      } else if (e.key === "3") {
        this.setTool("line");
        if (this.onToolChange) {
          this.onToolChange("line");
        }
      } else if (e.key === "4") {
        this.setTool("grab");
        if (this.onToolChange) {
          this.onToolChange("grab");
        }
      } else if (e.key === "5") {
        this.setTool("cursor");
        if (this.onToolChange) {
          this.onToolChange("cursor");
        }
      } else if (e.key === "6") {
        this.setTool("pencil");
        if (this.onToolChange) {
          this.onToolChange("pencil");
        }
      } else if (e.key === "7") {
        this.setTool("text");
        if (this.onToolChange) {
          this.onToolChange("text");
        }
      } else if (e.key === "Delete" && this.selectedShape) {

        this.existingShape = this.existingShape.filter(
          (x) => x.id !== this.selectedShape?.id,
        );
        const shapeId = this.selectedShape.id;
        this.selectedShape = null;
        this.render();
        this.socket?.send(
          JSON.stringify({
            type: "chat_delete",
            sharedKey: this.sharedKey,
            roomId: this.roomId,
            chatId: shapeId,
          }),
        );
      } else if (
        e.ctrlKey &&
        (e.key === "c" || e.key === "C") &&
        this.selectedShape
      ) {
        const data = this.selectedShape;
        const type = data.type;
        if (type === "rect") {
          this.clipboard = {
            type: type,
            x: this.liveMouseX,
            y: this.liveMouseY,
            width: data.width,
            height: data.height,
          };
        } else if (type === "elip") {
          this.clipboard = {
            type: type,
            centerX: this.liveMouseX,
            centerY: this.liveMouseY,
            radiusX: data.radiusX,
            radiusY: data.radiusY,
          };
        } else if (type === "line") {
          const w = data.endX - data.startX;
          const h = data.endY - data.startY;
          this.clipboard = {
            type: type,
            startX: this.liveMouseX,
            startY: this.liveMouseY,
            endX: this.liveMouseX + w,
            endY: this.liveMouseY + h,
          };
        } else if (type === "text") {
          this.clipboard = {
            type: type,
            x: this.liveMouseX,
            y: this.liveMouseY,
            content: data.content,
            width: data.width,
            nol: data.nol,
          };
        }
      } else if (
        e.ctrlKey &&
        (e.key === "v" || e.key === "V") &&
        this.clipboard
      ) {
        const data = this.clipboard;
        const type = data.type;
        if (type === "rect") {
          this.clipboard = {
            type: type,
            x: this.liveMouseX,
            y: this.liveMouseY,
            width: data.width,
            height: data.height,
          };
        } else if (type === "elip") {
          this.clipboard = {
            type: type,
            centerX: this.liveMouseX,
            centerY: this.liveMouseY,
            radiusX: data.radiusX,
            radiusY: data.radiusY,
          };
        } else if (type === "line") {
          const w = data.endX - data.startX;
          const h = data.endY - data.startY;
          this.clipboard = {
            type: type,
            startX: this.liveMouseX,
            startY: this.liveMouseY,
            endX: this.liveMouseX + w,
            endY: this.liveMouseY + h,
          };
        } else if (type === "text") {
          this.clipboard = {
            type: type,
            x: this.liveMouseX,
            y: this.liveMouseY,
            content: data.content,
            width: data.width,
            nol: data.nol,
          };
        }

        const payload = this.clipboard;
        this.clipboard = null;
        this.selectedShape = null;

        this.socket?.send(
          JSON.stringify({
            type: "chat_insert",
            message: JSON.stringify(payload),
            roomId: this.roomId,
          }),
        );
      }
    }
  };




  applyAiActions(actions: any[]) {
    actions.forEach(action => {
      if (action.op === 'insert') {
        this.socket?.send(JSON.stringify({
          type: "chat_insert",
          message: JSON.stringify(action.shape),
          sharedKey: this.sharedKey,
          roomId: this.roomId,
        }));
      } else if (action.op === 'update' && action.shapeId) {
        this.existingShape = this.existingShape.map(shape =>
          shape.id === action.shapeId
            ? { ...action.shape, id: action.shapeId }
            : shape
        );

        
        if (this.selectedShape?.id === action.shapeId) {
          this.selectedShape = { ...action.shape, id: action.shapeId };
        }

        this.render();


        this.socket?.send(JSON.stringify({
          type: "chat_update",
          message: JSON.stringify(action.shape),
          chatId: action.shapeId,
          sharedKey: this.sharedKey,
          roomId: this.roomId,
        }));
      } else if (action.op === 'delete' && action.shapeId) {

        const targetId =
          action.shapeId ??
          this.selectedShape?.id;

        if (!targetId) return;

        
        this.existingShape = this.existingShape.filter(
          shape => shape.id !== targetId
        );

        this.selectedShape = null;
        this.isSelecting = false;
        this.render();

        
        this.socket?.send(JSON.stringify({
          type: "chat_delete",
          chatId: targetId,
          sharedKey: this.sharedKey,
          roomId: this.roomId,
        }));
      }
    });
  }
}









