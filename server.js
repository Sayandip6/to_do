const express = require('express');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const DATA_FILE = path.join(__dirname, 'data', 'todos.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));



const readTodos = async () => {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
};

const writeTodos = async (todos) => {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2));
};



app.get('/api/todos', async (req, res) => {
  res.json(await readTodos());
});

app.post('/api/todos', async (req, res) => {
  const text = req.body.text?.trim();
  if (!text) return res.status(400).json({ error: 'Text required' });
  
  const todos = await readTodos();
  const newTodo = { id: Date.now().toString(), text, completed: false };
  todos.push(newTodo);
  await writeTodos(todos);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', async (req, res) => {
  const todos = await readTodos();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  
  if (req.body.text !== undefined) todo.text = req.body.text;
  if (req.body.completed !== undefined) todo.completed = req.body.completed;
  await writeTodos(todos);
  res.json(todo);
});

app.delete('/api/todos/:id', async (req, res) => {
  const todos = await readTodos();
  const filtered = todos.filter(t => t.id !== req.params.id);
  if (filtered.length === todos.length) return res.status(404).json({ error: 'Not found' });
  
  await writeTodos(filtered);
  res.status(204).end();
});

app.listen(process.env.PORT || 3000, () => 
  console.log(`Server running on http://localhost:${process.env.PORT || 3000}`)
);