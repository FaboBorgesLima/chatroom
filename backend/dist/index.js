"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws"); // Use require('ws').Server if not using "type": "module"
const room_1 = require("./room");
const user_1 = require("./user");
const server = new ws_1.WebSocketServer({ port: 8080 }); // Creates a WebSocket server on port 8080
const rooms = new Map();
server.on("connection", (conn, request) => {
    const url = new URL(request.url || "", `http://${request.headers.host}`);
    let roomId = url.searchParams.get("roomId");
    let userName = url.searchParams.get("userName") || "";
    let room;
    if (!roomId || !rooms.has(roomId)) {
        room = room_1.Room.create();
        rooms.set(room.id, room);
        roomId = room.id;
    }
    else {
        room = rooms.get(roomId);
    }
    let user;
    try {
        user = new user_1.User(conn, userName);
        const room = rooms.get(roomId);
        room.addUser(user);
    }
    catch (error) {
        conn.close(1008, "Unable to join room");
        return;
    }
    conn.on("open", (ws) => {
        console.log(JSON.stringify({ roomId }));
    });
    conn.on("message", (message) => {
        try {
            room.userSay(user, message);
        }
        catch (error) {
            console.error("Error handling message:", error);
        }
    });
    conn.on("close", () => {
        try {
            room.removeUser(user);
            if (room.users.size === 0) {
                rooms.delete(room.id);
            }
        }
        catch (error) {
            console.error("Error during user disconnect:", error);
        }
    });
});
console.log("WebSocket server is running on ws://localhost:8080");
//# sourceMappingURL=index.js.map