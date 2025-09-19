export type TaskStatus = "pending" | "in-progress" | "done";
export declare class Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    constructor(id: number, title: string, description: string, status?: TaskStatus);
    toString(): string;
}
//# sourceMappingURL=Task.d.ts.map