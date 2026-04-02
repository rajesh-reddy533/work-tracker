import { useEffect, useState } from "react";

function TasksPage({ goBack }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    fetch("http://localhost:5000/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE"
    }).then(() => fetchTasks());
  };

  return (
    <div style={{ padding: "30px" }}>
      <button onClick={goBack}>⬅ Back</button>

      <h2>Manage Tasks</h2>

      {tasks.map(task => (
        <div key={task._id} style={{ marginBottom: "10px" }}>
          <h4>{task.title}</h4>

          <button
            onClick={() => deleteTask(task.id)}
            style={{ background: "red", color: "white" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TasksPage;