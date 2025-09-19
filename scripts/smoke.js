/* eslint-disable no-console */
const path = require('path');
const fs = require('fs');
const { TaskManager } = require(path.resolve(__dirname, '..', 'dist', 'TaskManager.js'));

(async () => {
	const testFile = path.resolve(process.cwd(), 'tasks.test.json');
	// Ensure clean state
	if (fs.existsSync(testFile)) fs.unlinkSync(testFile);

	const manager = new TaskManager(path.basename(testFile));
	manager.loadFromFile();

	console.log('--- ADD ---');
	const t1 = manager.addTask('Buy milk', '2 liters of skim');
	const t2 = manager.addTask('Workout', '30 min run');
	console.log(t1.toString());
	console.log(t2.toString());

	console.log('\n--- VIEW ---');
	manager.viewTasks().forEach(t => console.log(t.toString()));

	console.log('\n--- SEARCH("run") ---');
	manager.searchTasks('run').forEach(t => console.log(t.toString()));

	console.log('\n--- UPDATE title/desc ---');
	manager.updateTask(t1.id, { title: 'Buy groceries', description: 'Milk and bread' });
	console.log(manager.findTaskById(t1.id).toString());

	console.log('\n--- MARK DONE ---');
	manager.markDone(t2.id);
	console.log(manager.findTaskById(t2.id).toString());

	console.log('\n--- DELETE first ---');
	manager.deleteTask(t1.id);
	manager.viewTasks().forEach(t => console.log(t.toString()));

	console.log('\n--- PERSISTENCE ---');
	manager.saveToFile();
	const manager2 = new TaskManager(path.basename(testFile));
	console.log('Reloaded count:', manager2.viewTasks().length);
})();
