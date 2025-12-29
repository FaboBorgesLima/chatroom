import { User } from "./user";
import { MessageType } from "./messageType";
export declare class Room {
    id: string;
    users: Map<string, User>;
    constructor(id: string, users: Map<string, User>);
    static create(): Room;
    addUser(user: User): void;
    removeUser(user: User): void;
    hasUser(user: User): boolean;
    userSay(user: User, type: MessageType, message: Buffer): void;
}
//# sourceMappingURL=room.d.ts.map