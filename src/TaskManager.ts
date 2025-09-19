import * as fs from "fs";
import * as path from "path";
import { Task, TaskStatus } from "./Task";

export class TaskManager {
    private tasks: Task[] = [];
    private storageFilePath: string;

    constructor(storageFileName: string = "tasks.json") {
        this.storageFilePath = path.resolve(process.cwd(), storageFileName);
        this.loadFromFile();
    }

    addTask(title: string, description: string): Task {
        const nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
        const task = new Task(nextId, title, description, "pending");
        this.tasks.push(task);
        this.saveToFile();
        return task;
    }

    viewTasks(): Task[] {
        return [...this.tasks];
    }

    findTaskById(id: number): Task | undefined {
        return this.tasks.find(t => t.id === id);
    }

    searchTasks(query: string): Task[] {
        const lower = query.toLowerCase();
        return this.tasks.filter(t =>
            t.title.toLowerCase().includes(lower) ||
            t.description.toLowerCase().includes(lower)
        );
    }

    updateTask(id: number, fields: { title?: string; description?: string; status?: TaskStatus }): boolean {
        const task = this.findTaskById(id);
        if (!task) return false;
        if (typeof fields.title === "string") task.title = fields.title;
        if (typeof fields.description === "string") task.description = fields.description;
        if (typeof fields.status === "string") task.status = fields.status;
        this.saveToFile();
        return true;
    }

    markDone(id: number): boolean {
        return this.updateTask(id, { status: "done" });
    }

    deleteTask(id: number): boolean {
        const before = this.tasks.length;
        this.tasks = this.tasks.filter(t => t.id !== id);
        const deleted = this.tasks.length !== before;
        if (deleted) this.saveToFile();
        return deleted;
    }

    saveToFile(): void {
        try {
            const data = JSON.stringify(this.tasks, null, 2);
            fs.writeFileSync(this.storageFilePath, data, { encoding: "utf-8" });
        } catch (error) {
            console.error("Failed to save tasks:", error);
        }
    }

    loadFromFile(): void {
        try {
            if (!fs.existsSync(this.storageFilePath)) {
                this.tasks = [];
                return;
            }
            const raw = fs.readFileSync(this.storageFilePath, { encoding: "utf-8" });
            const parsed: Array<{ id: number; title: string; description: string; status: TaskStatus } > = JSON.parse(raw);
            this.tasks = parsed.map(p => new Task(p.id, p.title, p.description, p.status));
        } catch (error) {
            console.error("Failed to load tasks, starting with empty list:", error);
            this.tasks = [];
        }
    }
}


