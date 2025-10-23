const fs = require("fs-extra");
const path = require("path");


const filePath = path.join(__dirname, "../data/todos.json");


// JSON faylni o‘qish
const readData = async () => {
  const data = await fs.readFile(filePath, "utf8");
  return JSON.parse(data);
};

// JSON faylga yozish
const writeData = async (data) => {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};

// GET /api/todos — barcha todos
exports.getTodos = async (req, res) => {
  const todos = await readData();
  const { completed, title } = req.query;

  let filtered = todos;

  // completed bo‘yicha filter
  if (completed) {
    filtered = filtered.filter(
      (t) => String(t.completed) === String(completed)
    );
  }

  // 🔍 title bo‘yicha qidirish
  if (title) {
    filtered = filtered.filter((t) =>
      t.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  res.json(filtered);
};

// GET /api/todos/:id — bitta todo
exports.getTodoById = async (req, res) => {
  const todos = await readData();
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: "Topilmadi" });
  res.json(todo);
};

// POST /api/todos — yangi todo
exports.createTodo = async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: "Title kerak" });

  const todos = await readData();
  const newTodo = {
    id: Date.now(),
    title,
    completed: false,
  };

  todos.push(newTodo);
  await writeData(todos);

  res.status(201).json(newTodo);
};

// PUT /api/todos/:id — yangilash
exports.updateTodo = async (req, res) => {
  const todos = await readData();
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: "Topilmadi" });

  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;

  await writeData(todos);
  res.json({ message: "Yangilandi", todo });
};

// DELETE /api/todos/:id — o‘chirish
exports.deleteTodo = async (req, res) => {
  let todos = await readData();
  const exists = todos.some((t) => t.id === parseInt(req.params.id));
  if (!exists) return res.status(404).json({ message: "Topilmadi" });

  todos = todos.filter((t) => t.id !== parseInt(req.params.id));
  await writeData(todos);

  res.json({ message: "O‘chirildi" });
};
