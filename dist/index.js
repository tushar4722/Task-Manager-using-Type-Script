"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_sync_1 = __importDefault(require("readline-sync"));
const TaskManager_1 = require("./TaskManager");
const manager = new TaskManager_1.TaskManager("tasks.json");
function printMenu() {
    console.log("\n=== Task Manager ===");
    console.log("1. Add Task");
    console.log("2. View Tasks");
    console.log("3. Search Tasks");
    console.log("4. Update Task");
    console.log("5. Mark Task as Done");
    console.log("6. Delete Task");
    console.log("7. Reload from file");
    console.log("0. Exit");
}
function addTask() {
    const title = readline_sync_1.default.question("Title: ");
    const description = readline_sync_1.default.question("Description: ");
    const task = manager.addTask(title.trim(), description.trim());
    console.log("Added:\n" + task.toString());
}
function viewTasks() {
    const tasks = manager.viewTasks();
    if (tasks.length === 0) {
        console.log("No tasks yet.");
        return;
    }
    tasks.forEach(t => console.log(t.toString() + "\n"));
}
function searchTasks() {
    const q = readline_sync_1.default.question("Search query: ");
    const results = manager.searchTasks(q.trim());
    if (results.length === 0) {
        console.log("No matching tasks.");
        return;
    }
    results.forEach(t => console.log(t.toString() + "\n"));
}
function updateTask() {
    const idStr = readline_sync_1.default.question("Task ID to update: ");
    const id = Number(idStr);
    if (!Number.isInteger(id)) {
        console.log("Invalid ID.");
        return;
    }
    const title = readline_sync_1.default.question("New title (leave blank to keep): ");
    const description = readline_sync_1.default.question("New description (leave blank to keep): ");
    const status = readline_sync_1.default.question("New status [pending|in-progress|done] (leave blank to keep): ");
    const fields = {};
    if (title.trim() !== "")
        fields.title = title.trim();
    if (description.trim() !== "")
        fields.description = description.trim();
    if (status.trim() !== "")
        fields.status = status.trim();
    const ok = manager.updateTask(id, fields);
    console.log(ok ? "Updated." : "Task not found.");
}
function markDone() {
    const idStr = readline_sync_1.default.question("Task ID to mark done: ");
    const id = Number(idStr);
    if (!Number.isInteger(id)) {
        console.log("Invalid ID.");
        return;
    }
    const ok = manager.markDone(id);
    console.log(ok ? "Marked done." : "Task not found.");
}
function deleteTask() {
    const idStr = readline_sync_1.default.question("Task ID to delete: ");
    const id = Number(idStr);
    if (!Number.isInteger(id)) {
        console.log("Invalid ID.");
        return;
    }
    const ok = manager.deleteTask(id);
    console.log(ok ? "Deleted." : "Task not found.");
}
function reload() {
    manager.loadFromFile();
    console.log("Reloaded from file.");
}
function main() {
    while (true) {
        printMenu();
        const choice = readline_sync_1.default.question("Choose an option: ");
        switch (choice.trim()) {
            case "1":
                addTask();
                break;
            case "2":
                viewTasks();
                break;
            case "3":
                searchTasks();
                break;
            case "4":
                updateTask();
                break;
            case "5":
                markDone();
                break;
            case "6":
                deleteTask();
                break;
            case "7":
                reload();
                break;
            case "0":
                console.log("Goodbye!");
                return;
            default:
                console.log("Invalid option. Try again.");
        }
    }
}
main();
//# sourceMappingURL=index.js.map