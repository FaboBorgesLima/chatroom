import { WebSocket } from "ws";
import { Room } from "./room";

export class User {
    public name: string;

    constructor(public ws: WebSocket, name: string) {
        if (
            !name ||
            name.trim() === "" ||
            name.length > 20 ||
            name.includes("/") ||
            name.length < 3
        ) {
            throw new Error("Invalid user name");
        }
        this.name = name.trim();
    }

    getIndex(room: Room): string {
        return `${room.id}/${this.name}`;
    }
}
