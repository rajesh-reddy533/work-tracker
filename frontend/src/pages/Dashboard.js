import { useEffect, useState } from "react";

function Dashboard({ user, logout }) {
  const [tasks, setTasks] = useState([]);

  const [taskId, setTaskId] = useState("");
  const [dependsOn, setDependsOn] = useState("");
  const [type, setType] = useState("full");
  const [threshold, setThreshold] = useState(50);

  const fetchTasks = () => {
    fetch("http://localhost:5000/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addDependency = () => {
    if (!taskId || !dependsOn) {
      alert("Select both tasks");
      return;
    }

    fetch("http://localhost:5000/dependency", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        taskId: Number(taskId),
        dependsOn: Number(dependsOn),
        type,
        threshold: Number(threshold)
      })
    }).then(() => {
      alert("Dependency Assigned");
      fetchTasks();
    });
  };

  return (
    <div style={{ display: "flex", fontFamily: "Arial" }}>
      
      {/* SIDEBAR */}
      <div
        style={{
          width: "220px",
          height: "100vh",
          background: "#0f172a",
          color: "white",
          padding: "20px"
        }}
      >
        <h2>⚡ Dashboard</h2>
        <p style={{ marginTop: "30px" }}>🏠 Overview</p>
        <p style={{ marginTop: "10px" }}>📋 Tasks</p>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, background: "#f1f5f9" }}>
        
        {/* TOPBAR */}
        <div
          style={{
            padding: "15px 30px",
            display: "flex",
            justifyContent: "space-between",
            background: "white"
          }}
        >
          <input placeholder="Search..." />
          <div>
            👤 {user.username}
            <button onClick={logout} style={{ marginLeft: "10px" }}>
              Logout
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ padding: "30px" }}>
          
          {/* STATS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              marginBottom: "30px"
            }}
          >
            <div style={cardStyle}>
              <h3>Total Tasks</h3>
              <p>{tasks.length}</p>
            </div>

            <div style={cardStyle}>
              <h3>Completed</h3>
              <p>{tasks.filter(t => t.progress === 100).length}</p>
            </div>

            <div style={cardStyle}>
              <h3>Blocked</h3>
              <p>{tasks.filter(t => t.blocked).length}</p>
            </div>
          </div>

          {/* 🔥 ADD DEPENDENCY (NO UI CHANGE, JUST SECTION) */}
          <div style={cardStyle}>
            <h3>Assign Dependency</h3>

            <select onChange={(e) => setTaskId(e.target.value)}>
              <option>Select Task</option>
              {tasks.map(t => (
                <option key={t._id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>

            <select
              onChange={(e) => setDependsOn(e.target.value)}
              style={{ marginLeft: "10px" }}
            >
              <option>Depends On</option>
              {tasks.map(t => (
                <option key={t._id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>

            <select
              onChange={(e) => setType(e.target.value)}
              style={{ marginLeft: "10px" }}
            >
              <option value="full">Full</option>
              <option value="partial">Partial</option>
            </select>

            <input
              type="number"
              placeholder="Threshold"
              onChange={(e) => setThreshold(e.target.value)}
              style={{ marginLeft: "10px", width: "80px" }}
            />

            <button
              onClick={addDependency}
              style={{ marginLeft: "10px" }}
            >
              Assign
            </button>
          </div>

          {/* TASK LIST */}
          <div style={{ marginTop: "30px" }}>
            {tasks.map(task => (
              <div key={task._id} style={taskStyle(task)}>
                <h4>{task.title}</h4>

                <p>Progress: {task.progress}%</p>

                {task.blocked && (
                  <p style={{ color: "red" }}>Blocked</p>
                )}

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={task.progress}
                  disabled={task.blocked}
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const taskStyle = (task) => ({
  padding: "10px",
  marginTop: "10px",
  borderRadius: "5px",
  background: task.blocked ? "#ffe6e6" : "#e6ffe6"
});

export default Dashboard;