//home.js
import React, { useEffect, useState } from "react";
import { Typography, Box, Button, TextField } from "@mui/material";

const HoverImage = ({ src, title, text }) => {
  const [hover, setHover] = useState(false);

  return (
    <Box
      sx={{ position: "relative", textAlign: "center" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={src}
        alt={title}
        style={{
          width: "140px",
          height: "140px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "0.5rem",
          transition: "transform 0.2s ease",
        }}
      />

      {/* popup newletter */}
      {hover && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(255,255,255,0.95)",
            padding: "1rem",
            borderRadius: "12px",
            width: "200px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
            zIndex: 10,
            textAlign: "center",
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            {title}
          </Typography>
          <Typography variant="body2">{text}</Typography>
        </Box>
      )}
    </Box>
  );
};

const Home = () => {
  const [popupVisible, setPopupVisible] = useState(false);

  // newsletter popup timer

  useEffect(() => {
    try {
      const lastShown = localStorage.getItem("newsletterLastShown");

      if (!lastShown || Date.now() - parseInt(lastShown) > 24 * 60 * 60 * 1000) {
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

  // main page ui
  
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "2rem",
        flexGrow: 1,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          mt: 1,
        }}
      >
        {/* logo*/}
        <img
          src="/images/logo.jpg"
          alt="Logo"
          style={{ width: "520px", marginBottom: "0.5rem" }}
        />

        {/* mission statement */}
        <Typography
          variant="h6"
          sx={{ mb: 4, fontWeight: 500, color: "#444" }}
        >
          The mission of Pawsitively Golden is to care for your pet, exactly as you would, while you're away.
        </Typography>

        {/* paragraph */}
        <Typography
          variant="body1"
          sx={{
            maxWidth: "700px",
            mb: 4,
            fontSize: "1.15rem",
            color: "#555",
            lineHeight: 1.6,
          }}
        >
          At Pawsitively Golden, we believe every pet deserves exceptional care,
          attention, and love. With a focus on elderly pets, we offer what traditional kennels can't:
          sole attention on your pet. To keep their stress levels low, we will take care of your pets
          in your home, directly according to your directions. Whether you’re looking for daily dog walks,
          vacation pet-sitting, or companionship for your furry family member, we’re dedicated to making sure
          they feel safe, happy, and at home.Thank you for trusting us to care for your beloved pets!  
          <br />
          <br />
          
          Check out some of our clients reviews pictured below!
        </Typography>


        {/* hover image quotes */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "2rem",
            maxWidth: "900px",
          }}
        >
          <HoverImage
            src="/images/Rocky.jpg"
            title="Rocko"
            text="While I was away Rocko was taken care of impeccably. I'm so glad they used his raincoat and added pictures to the blog daily!"
          />
          <HoverImage
            src="/images/Birdie.jpg"
            title="Birdie"
            text="I'm glad Birdie was able to keep her routine of hikes and playing in the snow while I was on my work trip!"
          />
          <HoverImage
            src="/images/baby.jpg"
            title="Baby"
            text="Even though Baby likes to keep her distance and hide, it was so comforting to know she wasn’t alone!"
          />
          <HoverImage
            src="/images/Ludwig.jpg"
            title="Ludwig"
            text="The daily blog was a nice touch — I always knew how he was doing while I was away."
          />
        </Box>
      </Box>

      {/* -----------------------------------------
            popup
      ------------------------------------------ */}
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
              boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
              position: "relative",
            }}
          >
            {/* Close button */}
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
              Get the latest pet care updates!
            </Typography>

            {/* Email Form */}
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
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
  );
};

export default Home;
