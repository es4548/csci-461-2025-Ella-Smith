import React from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

const Name2 = () => {
  const imageHeight = 700; // taller for images to show more

  return (
    <Box sx={{ p: 3, maxWidth: "800px", margin: "0 auto" }}>
      <Typography
        variant="h4"
        sx={{ mb: 4, fontWeight: "bold", textAlign: "center" }}
      >
        Daily Pet Updates
      </Typography>

      {/* Rocko */}
      <Typography variant="h5" sx={{ mb: 1, fontWeight: "bold" }}>
        12/10/2025
      </Typography>
      <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
        Rocko
      </Typography>
      <Box
        sx={{
          width: "100%",
          height: `${imageHeight}px`,
          overflow: "hidden",
          borderRadius: "12px",
          mb: 2,
        }}
      >
        <img
          src="/images/RockoRaincoat.jpeg"
          alt="Pug in a raincoat"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
      <Typography sx={{ mb: 5 }}>
        Rocko braved the rain today—luckily his raincoat was handy! He was very
        well-behaved all day and spent most of it napping peacefully.
      </Typography>

      {/* Birdie */}
      <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
        Birdie
      </Typography>
      <Box
        sx={{
          width: "100%",
          height: `${imageHeight}px`,
          overflow: "hidden",
          borderRadius: "12px",
          mb: 2,
        }}
      >
        <img
          src="/images/Birdie.jpg"
          alt="German Shepherd in the snow"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
      <Typography sx={{ mb: 5 }}>
        Birdie had a ball in the snow today! Literally! We played fetch in the
        snow, and she was happy as can be.
      </Typography>

      {/* Ludwig */}
      <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
        Ludwig
      </Typography>
      <Box
        sx={{
          width: "100%",
          height: `${imageHeight}px`,
          overflow: "hidden",
          borderRadius: "12px",
          mb: 2,
        }}
      >
        <img
          src="/images/Ludwig.jpg"
          alt="Ludwig"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
      <Typography sx={{ mb: 5 }}>
        Today Ludwig spent most of the day sleeping, directly on the floor, even
        though his bed was 2 feet away. He ate all his food and was very well
        behaved.
      </Typography>

      {/* Baby */}
      <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
        Baby
      </Typography>
      <Box
        sx={{
          width: "100%",
          height: `${imageHeight}px`,
          overflow: "hidden",
          borderRadius: "12px",
          mb: 2,
        }}
      >
        <img
          src="/images/baby.jpg"
          alt="cat peeking out of stair rail"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
      <Typography sx={{ mb: 5 }}>
        Today Baby played hide and seek with me. She meowed until I was done
        getting her food prepared, then patiently waited for me to leave so that
        she could eat it.
      </Typography>

      {/* Newsletter Signup */}
      <Box
        sx={{
          mt: 6,
          p: 3,
          border: "1px solid #ccc",
          borderRadius: "12px",
          textAlign: "center",
          background: "#fafafa",
        }}
      >
        <Typography variant="h6" gutterBottom>
          Join Our Newsletter
        </Typography>

        <Typography sx={{ mb: 2 }}>
          Subscribe for updates, promotions, and pet care tips!
        </Typography>

        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            const email = e.target.email.value;
            alert(`Thanks for subscribing, ${email}!`);
            e.target.reset();
          }}
        >
          <TextField
            name="email"
            type="email"
            placeholder="Enter your email"
            required
            fullWidth
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" fullWidth>
            Subscribe
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Name2;
