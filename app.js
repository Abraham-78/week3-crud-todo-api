const express = require('express');
const app = express();
app.use(express.json());

let todos = [
  { id: 1, task: 'Your first task', completed: false },
  { id: 2, task: 'Your second task', completed: true },
];

app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// GET Active – Bonus: only incomplete todos (before /:id)
app.get('/todos/active', (req, res) => {
  const active = todos.filter((t) => !t.completed);
  res.status(200).json(active);
});

// GET Completed – existing class route (before /:id)
app.get('/todos/completed', (req, res) => {
  const completed = todos.filter((t) => t.completed);
  res.status(200).json(completed);
});

// GET Single – Read by ID
app.get('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.status(200).json(todo);
});

// POST New – Create (requires "task" field)
app.post('/todos', (req, res) => {
  const { task, completed } = req.body || {};

  if (typeof task !== 'string' || !task.trim()) {
    return res.status(400).json({ error: '"task" field is required' });
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: '"completed" must be true or false' });
  }

  const nextId = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  const newTodo = {
    id: nextId,
    task: task.trim(),
    completed: completed !== undefined ? completed : false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PATCH Update – Partial (strict validation before mutating)
app.patch('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });

  const { task, completed } = req.body || {};

  if (task !== undefined && (typeof task !== 'string' || !task.trim())) {
    return res.status(400).json({ error: '"task" must be a non-empty string' });
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: '"completed" must be true or false' });
  }

  if (task !== undefined) todo.task = task.trim();
  if (completed !== undefined) todo.completed = completed;

  res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === initialLength) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  res.status(204).send();
});

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// JSON syntax error handler
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
