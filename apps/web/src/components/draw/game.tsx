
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


  roomId: string;
  socket: WebSocket;
  sharedKey: string;
  canvas: HTMLCanvasElement;

  constructor(roomId: string,
    socket: WebSocket,
    sharedKey: string,
    canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.roomId = roomId;
    this.sharedKey = sharedKey;
    this.socket = socket;
  }
}