# Task Manager (TypeScript, Node.js)

A simple console-based Task Manager demonstrating TypeScript, OOP, CRUD, and JSON file persistence.

## Features
- Add Task (ID, Title, Description, Status)
- View Tasks (list all tasks)
- Search / Update Task (mark as done / update description/title/status)
- Delete Task
- Save to and load from JSON file (`tasks.json`)

## Tech Stack
- TypeScript (Node.js)
- OOP (`Task`, `TaskManager`)
- File Handling (JSON via Node `fs`)
- `readline-sync` for console input

## Setup
```bash
npm install
```

## Build
```bash
npm run build
```

## Run
```bash
npm start
```

This compiles TypeScript to `dist/` and runs `node dist/index.js`.

## Project Structure
```
src/
  Task.ts
  TaskManager.ts
  index.ts
```

## Development
- Watch mode: `npm run dev`
- TypeScript config: `tsconfig.json` (CommonJS, Node, strict)

## Git
```bash
git init
git add .
git commit -m "Initial commit - Task Manager in TypeScript"
```
Then create a GitHub repo and push:
```bash
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

## Notes
- Tasks persist to `tasks.json` in the working directory.
- Status values: `pending`, `in-progress`, `done`.
