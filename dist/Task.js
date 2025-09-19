"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
class Task {
    constructor(id, title, description, status = "pending") {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
    }
    toString() {
        return `[#${this.id}] ${this.title} - ${this.status}\n${this.description}`;
    }
}
exports.Task = Task;
//# sourceMappingURL=Task.js.map