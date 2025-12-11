// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Box, Button, Typography, TextField } from "@mui/material";

import Sidebar from "./components/sidebar";
import Footer from "./components/footer";
import Home from "./pages/home";
import Contact from "./pages/contact";
import Name1 from "./pages/Services";
import Name2 from "./pages/name2";
import Name3 from "./pages/name3";
import Name4 from "./pages/name4"; 
import Signup from "./pages/signup";
import Login from "./pages/login";

function App() {
  const [popupVisible, setPopupVisible] = useState(false);

  useEffect(() => {
    try {
      const lastShown = localStorage.getItem("newsletterLastShown");
      if (!lastShown || Date.now() - parseInt(lastShown) > 24 * 60 * 60 * 1000) {
        const timer = setTimeout(() => setPopupVisible(true), 2000);
        return () => clearTimeout(timer);
      }
    } catch (error) {
      console.warn("localStorage not accessible:", error);
    }
  }, []);

  const handleClosePopup = () => {
    setPopupVisible(false);
    try {
      localStorage.setItem("newsletterLastShown", Date.now().toString());
    } catch (error) {
      console.warn("localStorage write failed:", error);
    }
  };

  const handleSubmitPopup = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    alert(`Thanks for subscribing, ${email}!`);
    handleClosePopup();
  };

  return (
    <Router>
      {/* NAVBAR */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 24px",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #ddd",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1200,
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <Box
            component="img"
            src="/images/logomini.png"
            alt="Pawsitively Golden Logo"
            sx={{
            height: 55,
            width: "auto",
            cursor: "pointer",
            }}
/>

        </Link>

        <Box sx={{ display: "flex", gap: "12px" }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <Button variant="outlined">Login</Button>
          </Link>
          <Link to="/signup" style={{ textDecoration: "none" }}>
            <Button variant="contained">Sign Up</Button>
          </Link>
        </Box>
      </Box>

      {/* MAIN APP LAYOUT */}
      <Box sx={{ display: "flex", flexGrow: 1, mt: "64px" }}>
        <Sidebar />

        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/Name1" element={<Name1 />} />
            <Route path="/name2" element={<Name2 />} />
            <Route path="/name3" element={<Name3 />} />
            <Route path="/name4" element={<Name4 />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />

          </Routes>
        </Box>
      </Box>

      <Footer />

      {/* Newsletter Popup */}
      {popupVisible && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <Box
            sx={{
              backgroundColor: "#fff",
              padding: "2rem",
              borderRadius: "12px",
              width: "90%",
              maxWidth: "400px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
              position: "relative",
            }}
          >
            <Button
              onClick={handleClosePopup}
              sx={{
                position: "absolute",
                top: "10px",
                right: "15px",
                minWidth: 0,
                padding: 0,
                fontSize: "1.5rem",
                color: "black",
              }}
            >
              &times;
            </Button>

            <Typography variant="h6" gutterBottom>
              Subscribe to our Newsletter!
            </Typography>

            <Typography gutterBottom>
              Get the latest updates sent directly to your email!
            </Typography>

            <Box component="form" onSubmit={handleSubmitPopup} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                sx={{ mb: 2 }}
              />
              <Button type="submit" variant="contained" fullWidth>
                Subscribe
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Router>
  );
}

export default App;
