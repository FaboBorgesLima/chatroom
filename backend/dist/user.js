"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    ws;
    name;
    constructor(ws, name) {
        this.ws = ws;
        if (!name ||
            name.trim() === "" ||
            name.length > 20 ||
            name.includes("/") ||
            name.length < 3) {
            throw new Error("Invalid user name");
        }
        this.name = name.trim();
    }
    getIndex(room) {
        return `${room.id}/${this.name}`;
    }
}
exports.User = User;
//# sourceMappingURL=user.js.map