import readlineSync from "readline-sync";
import { TaskManager } from "./TaskManager";

const manager = new TaskManager("tasks.json");

function printMenu(): void {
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

function addTask(): void {
    const title = readlineSync.question("Title: ");
    const description = readlineSync.question("Description: ");
    const task = manager.addTask(title.trim(), description.trim());
    console.log("Added:\n" + task.toString());
}

function viewTasks(): void {
    const tasks = manager.viewTasks();
    if (tasks.length === 0) {
        console.log("No tasks yet.");
        return;
    }
    tasks.forEach(t => console.log(t.toString() + "\n"));
}

function searchTasks(): void {
    const q = readlineSync.question("Search query: ");
    const results = manager.searchTasks(q.trim());
    if (results.length === 0) {
        console.log("No matching tasks.");
        return;
    }
    results.forEach(t => console.log(t.toString() + "\n"));
}

function updateTask(): void {
    const idStr = readlineSync.question("Task ID to update: ");
    const id = Number(idStr);
    if (!Number.isInteger(id)) {
        console.log("Invalid ID.");
        return;
    }
    const title = readlineSync.question("New title (leave blank to keep): ");
    const description = readlineSync.question("New description (leave blank to keep): ");
    const status = readlineSync.question("New status [pending|in-progress|done] (leave blank to keep): ");

    const fields: any = {};
    if (title.trim() !== "") fields.title = title.trim();
    if (description.trim() !== "") fields.description = description.trim();
    if (status.trim() !== "") fields.status = status.trim();

    const ok = manager.updateTask(id, fields);
    console.log(ok ? "Updated." : "Task not found.");
}

function markDone(): void {
    const idStr = readlineSync.question("Task ID to mark done: ");
    const id = Number(idStr);
    if (!Number.isInteger(id)) {
        console.log("Invalid ID.");
        return;
    }
    const ok = manager.markDone(id);
    console.log(ok ? "Marked done." : "Task not found.");
}

function deleteTask(): void {
    const idStr = readlineSync.question("Task ID to delete: ");
    const id = Number(idStr);
    if (!Number.isInteger(id)) {
        console.log("Invalid ID.");
        return;
    }
    const ok = manager.deleteTask(id);
    console.log(ok ? "Deleted." : "Task not found.");
}

function reload(): void {
    manager.loadFromFile();
    console.log("Reloaded from file.");
}

function main(): void {
    while (true) {
        printMenu();
        const choice = readlineSync.question("Choose an option: ");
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


