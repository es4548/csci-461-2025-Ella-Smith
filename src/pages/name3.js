// Fundraising.js
import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Modal,
  TextField,
} from "@mui/material";

const Name3 = () => {
  const [open, setOpen] = useState(false);

  // Replace these with your actual image paths
  const image1 = "/path/to/your/image1.jpg";
  const image2 = "/path/to/your/image2.jpg";

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just close modal and show alert
    alert("Thank you for your donation!");
    handleClose();
  };

  return (
    <Box sx={{ p: 4 }}>

      <Typography variant="h3" gutterBottom>
        Fundraising Initiatives
      </Typography>

      {/* Intro about donations */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        Your support makes a big difference! Our fundraising initiatives help
        us grow and serve more clients. Here’s how your donations
        are used:
      </Typography>

      {/* Donation Breakdown */}
      <Paper sx={{ p: 3, mb: 4, backgroundColor: "#f5f5f5" }}>
        <Typography variant="h5" gutterBottom>
          Donation Impact
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          • <strong>80%</strong> of donations directly cover staff salaries.
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          • The remaining <strong>20%</strong> supports office space, supplies,
          and future outreach events.
        </Typography>
      </Paper>

      {/* grahs */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          {image1 ? (
            <Box
              component="img"
              src="/images/barchart.png"
              alt="Fundraising Initiative 1"
              sx={{
                width: "100%",
                height: 250,
                objectFit: "contain",
                backgroundColor: "#ffffffff",
              }}
            />
          ) : (
            <Box
              sx={{
                height: 250,
                backgroundColor: "#ffffffff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography variant="subtitle1">[Image 1 Placeholder]</Typography>
            </Box>
          )}
        </Grid>
        <Grid item xs={12} md={6}>
          {image2 ? (
            <Box
              component="img"
              src="/images/piechart.png"
              alt="Fundraising Initiative 2"
              sx={{
                width: "100%",
                height: 250,
                objectFit: "contain",
                backgroundColor: "#ffffffff",
              }}
            />
          ) : (
            <Box
              sx={{
                height: 250,
                backgroundColor: "#ffffffff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography variant="subtitle1">[Image 2 Placeholder]</Typography>
            </Box>
          )}
        </Grid>
      </Grid>

      <Box textAlign="center">
        <Typography variant="h6" sx={{ mb: 2 }}>
          Join us in making a difference!
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleOpen}
        >
          Donate Now
        </Button>
      </Box>

      {/* Donation Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h6">Enter Your Donation Details</Typography>
          <TextField label="Name on Card" required fullWidth />
          <TextField label="Card Number" required fullWidth />
          <TextField label="Expiry Date (MM/YY)" required fullWidth />
          <TextField label="CVC" required fullWidth />
          <TextField label="Amount ($)" type="number" required fullWidth />
          <Button type="submit" variant="contained" color="primary">
            Donate
          </Button>
          <Button onClick={handleClose} color="secondary">
            Cancel
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default Name3;
