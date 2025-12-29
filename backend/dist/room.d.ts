import { User } from "./user";
export declare class Room {
    id: string;
    users: Map<string, User>;
    constructor(id: string, users: Map<string, User>);
    static create(): Room;
    addUser(user: User): void;
    removeUser(user: User): void;
    hasUser(user: User): boolean;
    userSay(user: User, message: string): void;
}
//# sourceMappingURL=room.d.ts.map