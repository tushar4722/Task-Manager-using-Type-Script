import { Task, TaskStatus } from "./Task";
export declare class TaskManager {
    private tasks;
    private storageFilePath;
    constructor(storageFileName?: string);
    addTask(title: string, description: string): Task;
    viewTasks(): Task[];
    findTaskById(id: number): Task | undefined;
    searchTasks(query: string): Task[];
    updateTask(id: number, fields: {
        title?: string;
        description?: string;
        status?: TaskStatus;
    }): boolean;
    markDone(id: number): boolean;
    deleteTask(id: number): boolean;
    saveToFile(): void;
    loadFromFile(): void;
}
//# sourceMappingURL=TaskManager.d.ts.map