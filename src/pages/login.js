//login.js
import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // temp login system using localStorage
    localStorage.setItem("loggedIn", "true");

    // Redirect to home
    window.location.href = "/";
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Log In</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #999" }}
        />

        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #999" }}
        />

        <button className="btn" type="submit">
          Log In
        </button>
      </form>
    </div>
  );
};

export default Login;
