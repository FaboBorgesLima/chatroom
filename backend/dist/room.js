"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = void 0;
const node_crypto_1 = require("node:crypto");
class Room {
    id;
    users;
    constructor(id, users) {
        this.id = id;
        this.users = users;
    }
    static create() {
        return new Room((0, node_crypto_1.randomUUID)(), new Map());
    }
    addUser(user) {
        if (this.hasUser(user)) {
            throw new Error("User already in room");
        }
        if (this.users.size >= 10) {
            throw new Error("Room is full");
        }
        this.users.set(user.getIndex(this), user);
    }
    removeUser(user) {
        if (!this.hasUser(user)) {
            throw new Error("User not in room");
        }
        this.users.delete(user.getIndex(this));
    }
    hasUser(user) {
        return this.users.has(user.getIndex(this));
    }
    userSay(user, type, message) {
        if (!this.hasUser(user)) {
            throw new Error("User not in room");
        }
        const payload = Buffer.concat([
            Buffer.from(`{"user":"${user.name}","type":"${type}","message":"`),
            message,
            Buffer.from('"}'),
        ]);
        for (const [, u] of this.users) {
            u.ws.send(payload);
        }
    }
}
exports.Room = Room;
//# sourceMappingURL=room.js.map