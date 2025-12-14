import React, { useEffect, useState } from "react";
import { Typography, Box, Button, TextField } from "@mui/material";

const Home = () => {
  const [popupVisible, setPopupVisible] = useState(false);

  useEffect(() => {
    try {
      const lastShown = localStorage.getItem("newsletterLastShown");

      if (!lastShown || Date.now() - parseInt(lastShown) > 24 * 60 * 60 * 1000) {
        // Show popup after 3 seconds
        const timer = setTimeout(() => setPopupVisible(true), 3000);
        return () => clearTimeout(timer);
      }
    } catch (error) {
      console.warn("localStorage not accessible:", error);
    }
  }, []);

  const handleClose = () => {
    setPopupVisible(false);
    try {
      // Store the current timestamp
      localStorage.setItem("newsletterLastShown", Date.now().toString());
    } catch (error) {
      console.warn("localStorage write failed:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    alert(`Thanks for subscribing, ${email}!`);
    handleClose();
  };

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", padding: "2rem" }}>
      {/* Homepage content */}
      <Typography variant="h4" gutterBottom>
        Homepage
      </Typography>
      <Typography>main content area</Typography>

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
              onClick={handleClose}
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
              Get the latest updates to your email!
            </Typography>

            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                sx={{ mb: 2 }}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                Subscribe
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Home;
