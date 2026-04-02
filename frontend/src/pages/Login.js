import { useState } from "react";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.message) {
          alert("Invalid credentials");
        } else {
          setUser(data);
        }
      });
  };

  return (
    <div style={{ height: "100vh", display: "flex" }}>
      
      {/* LEFT SIDE */}
      <div
        style={{
          flex: 1,
          background: "linear-gradient(135deg, #5f2c82, #49a09d)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px"
        }}
      >
        <h1 style={{ fontSize: "28px" }}>🚀 Work Tracker</h1>
        <p style={{ marginTop: "20px", textAlign: "center" }}>
          Manage Tasks, Track Progress,  
          <br /> Control Dependencies Easily
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f4f6f8"
        }}
      >
        <div
          style={{
            width: "320px",
            padding: "30px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
          }}
        >
          <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
            Login
          </h2>

          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc"
            }}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "1px solid #ccc"
            }}
          />

          <button
            onClick={login}
            style={{
              width: "100%",
              padding: "10px",
              background: "#5f2c82",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Login
          </button>

          <p style={{ textAlign: "center", marginTop: "15px", fontSize: "12px" }}>
            © Work Tracker
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;