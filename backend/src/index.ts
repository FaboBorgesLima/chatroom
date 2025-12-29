import { IncomingMessage } from "http";
import { WebSocketServer, WebSocket } from "ws"; // Use require('ws').Server if not using "type": "module"
import { Room } from "./room";
import { User } from "./user";
import { MessageType } from "./messageType";

const server = new WebSocketServer({ port: 8080 }); // Creates a WebSocket server on port 8080
const rooms: Map<string, Room> = new Map();

server.on("connection", (conn: WebSocket, request: IncomingMessage) => {
    const url = new URL(request.url || "", `http://${request.headers.host}`);
    let roomId = url.searchParams.get("roomId");
    let userName = url.searchParams.get("userName") || "";

    let room: Room;

    if (!roomId || !rooms.has(roomId)) {
        room = Room.create();
        rooms.set(room.id, room);
        roomId = room.id;
    } else {
        room = rooms.get(roomId)!;
    }

    let user: User;

    try {
        user = new User(conn, userName);
        const room = rooms.get(roomId)!;
        room.addUser(user);
    } catch (error) {
        conn.close(1008, "Unable to join room");
        return;
    }

    conn.send(JSON.stringify({ roomId }));

    room.userSay(
        user,
        MessageType.JOIN_ROOM,
        Buffer.from(`${user.name} has joined the room.`)
    );

    conn.on("message", (message: Buffer) => {
        try {
            console.log("Received message:", message);
            room.userSay(user, MessageType.CHAT_MESSAGE, message);
        } catch (error) {
            console.error("Error handling message:", error);
        }
    });

    conn.on("close", () => {
        try {
            room.userSay(
                user,
                MessageType.LEAVE_ROOM,
                Buffer.from(`${user.name} has left the room.`)
            );
            room.removeUser(user);
            if (room.users.size === 0) {
                rooms.delete(room.id);
            }
        } catch (error) {
            console.error("Error during user disconnect:", error);
        }
    });
});

console.log("WebSocket server is running on ws://localhost:8080");
