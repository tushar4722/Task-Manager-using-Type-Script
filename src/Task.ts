export type TaskStatus = "pending" | "in-progress" | "done";

export class Task {
    public id: number;
    public title: string;
    public description: string;
    public status: TaskStatus;

    constructor(id: number, title: string, description: string, status: TaskStatus = "pending") {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
    }

    toString(): string {
        return `[#${this.id}] ${this.title} - ${this.status}\n${this.description}`;
    }
}


