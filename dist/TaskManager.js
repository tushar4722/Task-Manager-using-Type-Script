"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskManager = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const Task_1 = require("./Task");
class TaskManager {
    constructor(storageFileName = "tasks.json") {
        this.tasks = [];
        this.storageFilePath = path.resolve(process.cwd(), storageFileName);
        this.loadFromFile();
    }
    addTask(title, description) {
        const nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
        const task = new Task_1.Task(nextId, title, description, "pending");
        this.tasks.push(task);
        this.saveToFile();
        return task;
    }
    viewTasks() {
        return [...this.tasks];
    }
    findTaskById(id) {
        return this.tasks.find(t => t.id === id);
    }
    searchTasks(query) {
        const lower = query.toLowerCase();
        return this.tasks.filter(t => t.title.toLowerCase().includes(lower) ||
            t.description.toLowerCase().includes(lower));
    }
    updateTask(id, fields) {
        const task = this.findTaskById(id);
        if (!task)
            return false;
        if (typeof fields.title === "string")
            task.title = fields.title;
        if (typeof fields.description === "string")
            task.description = fields.description;
        if (typeof fields.status === "string")
            task.status = fields.status;
        this.saveToFile();
        return true;
    }
    markDone(id) {
        return this.updateTask(id, { status: "done" });
    }
    deleteTask(id) {
        const before = this.tasks.length;
        this.tasks = this.tasks.filter(t => t.id !== id);
        const deleted = this.tasks.length !== before;
        if (deleted)
            this.saveToFile();
        return deleted;
    }
    saveToFile() {
        try {
            const data = JSON.stringify(this.tasks, null, 2);
            fs.writeFileSync(this.storageFilePath, data, { encoding: "utf-8" });
        }
        catch (error) {
            console.error("Failed to save tasks:", error);
        }
    }
    loadFromFile() {
        try {
            if (!fs.existsSync(this.storageFilePath)) {
                this.tasks = [];
                return;
            }
            const raw = fs.readFileSync(this.storageFilePath, { encoding: "utf-8" });
            const parsed = JSON.parse(raw);
            this.tasks = parsed.map(p => new Task_1.Task(p.id, p.title, p.description, p.status));
        }
        catch (error) {
            console.error("Failed to load tasks, starting with empty list:", error);
            this.tasks = [];
        }
    }
}
exports.TaskManager = TaskManager;
//# sourceMappingURL=TaskManager.js.map