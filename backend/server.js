const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/worktracker")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Models
const User = mongoose.model("User", {
  username: String,
  password: String,
  role: String
});

const Task = mongoose.model("Task", {
  id: Number,
  title: String,
  progress: Number,
  blocked: Boolean
});

const Dependency = mongoose.model("Dependency", {
  taskId: Number,
  dependsOn: Number,
  type: String,
  threshold: Number
});

// Update blocking logic
async function updateBlocking() {
  const tasks = await Task.find();
  const deps = await Dependency.find();

  for (let task of tasks) {
    const dep = deps.find(d => d.taskId === task.id);

    if (!dep) {
      task.blocked = false;
      await task.save();
      continue;
    }

    const parent = await Task.findOne({ id: dep.dependsOn });

    if (!parent) {
      task.blocked = true;
    } else if (dep.type === "full") {
      task.blocked = parent.progress < 100;
    } else {
      task.blocked = parent.progress < dep.threshold;
    }

    await task.save();
  }
}

// Routes

// 🔥 Create default user (open once)
app.get("/create-user", async (req, res) => {
  const user = new User({
    username: "admin",
    password: "1234",
    role: "admin"
  });

  await user.save();
  res.send("User created");
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json(user);
});

// Tasks
app.get("/tasks", async (req, res) => {
  await updateBlocking();
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  const count = await Task.countDocuments();

  const task = new Task({
    id: count + 1,
    title: req.body.title,
    progress: 0,
    blocked: false
  });

  await task.save();
  res.json(task);
});

app.put("/tasks/:id", async (req, res) => {
  const task = await Task.findOne({ id: req.params.id });

  if (task.blocked) {
    return res.status(400).json({ message: "Task is blocked!" });
  }

  task.progress = req.body.progress;
  await task.save();

  await updateBlocking();

  res.json(task);
});

// Dependency
app.post("/dependency", async (req, res) => {
  const dep = new Dependency(req.body);
  await dep.save();

  await updateBlocking();

  res.json(dep);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
// 🔥 DELETE TASK
app.delete("/tasks/:id", async (req, res) => {
  await Task.deleteOne({ id: req.params.id });
  res.json({ message: "Task deleted" });
});