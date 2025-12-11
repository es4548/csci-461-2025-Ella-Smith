//navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "./app.css"; 

const Navbar = () => {
  const loggedIn = localStorage.getItem("loggedIn") === "true";

  const handleLogout = () => {
    localStorage.setItem("loggedIn", "false");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="logo">Pawsitively Golden</div>

      {!loggedIn ? (
        <div className="auth-buttons">
          <Link to="/signup" className="btn">Sign Up</Link>
          <Link to="/login" className="btn">Log In</Link>
        </div>
      ) : (
        <button className="btn logout" onClick={handleLogout}>Logout</button>
      )}
    </nav>
  );
};

export default Navbar;
