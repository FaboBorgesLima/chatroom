import { WebSocket } from "ws";
import { Room } from "./room";
export declare class User {
    ws: WebSocket;
    name: string;
    constructor(ws: WebSocket, name: string);
    getIndex(room: Room): string;
}
//# sourceMappingURL=user.d.ts.map