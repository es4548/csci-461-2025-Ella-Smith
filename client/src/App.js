import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box, Button, Typography, TextField } from "@mui/material";

import Sidebar from './components/sidebar';
import Footer from './components/footer';
import Home from './pages/home';
import Contact from './pages/contact';
import Name1 from './pages/name1';
import Name2 from './pages/name2';
import Name3 from './pages/name3';
import Name4 from './pages/name4';
import Signup from './pages/signup';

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
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <Box sx={{ flexGrow: 1, p: 3, backgroundColor: '#f5f5f5' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/name1" element={<Name1 />} />
            <Route path="/name2" element={<Name2 />} />
            <Route path="/name3" element={<Name3 />} />
            <Route path="/name4" element={<Name4 />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
          <Footer />
        </Box>

        {/* Popup overlay */}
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
                <Button type="submit" variant="contained" color="primary" fullWidth>
                  Subscribe
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Router>
  );
}

export default App;
