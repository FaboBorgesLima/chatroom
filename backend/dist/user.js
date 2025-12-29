"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    ws;
    name;
    constructor(ws, name) {
        this.ws = ws;
        this.name = name;
    }
    getIndex(room) {
        return `${room.id}/${this.name}`;
    }
}
exports.User = User;
//# sourceMappingURL=user.js.map