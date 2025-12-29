import { randomUUID } from "node:crypto";
import { User } from "./user";

export class Room {
    constructor(public id: string, public users: Map<string, User>) {}

    static create(): Room {
        return new Room(randomUUID(), new Map());
    }

    addUser(user: User): void {
        if (this.hasUser(user)) {
            throw new Error("User already in room");
        }

        if (this.users.size >= 10) {
            throw new Error("Room is full");
        }

        this.users.set(user.getIndex(this), user);
    }

    removeUser(user: User): void {
        if (!this.hasUser(user)) {
            throw new Error("User not in room");
        }
        this.users.delete(user.getIndex(this));
    }

    hasUser(user: User): boolean {
        return this.users.has(user.getIndex(this));
    }

    userSay(user: User, message: string): void {
        if (!this.hasUser(user)) {
            throw new Error("User not in room");
        }
        const payload = JSON.stringify({ user: user.name, message });
        for (const [, u] of this.users) {
            u.ws.send(payload);
        }
    }
}
