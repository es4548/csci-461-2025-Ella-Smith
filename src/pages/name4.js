//Name4.js
import React, { useState } from "react";
import { Box, Typography, Grid, Paper, Button } from "@mui/material";
import Application from "../components/application";

const roleImages = {
  "Part-Time Pet Sitters": "/images/dogicon.png",
  "Office Manager": "/images/calendaricon.png",
  "Financial Advisor": "/images/moneyicon.png",
  "Marketing Manager": "/images/marketingicon.png",
};

const Name4 = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const staffRoles = [
    { title: "Part-Time Pet Sitters", description: "2 detail-oriented pet sitters who love animals." },
    { title: "Office Manager", description: "Manage scheduling and office operations." },
    { title: "Financial Advisor", description: "Organize financials and outreach events." },
    { title: "Marketing Manager", description: "Promote business and plan community events." },
  ];

  const handleOpenModal = (role) => {
    setSelectedRole(role);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedRole("");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h3" textAlign="center" gutterBottom sx={{ color: "#342e8bff" }}>
        Join Our Team
      </Typography>

      <Typography variant="body1" textAlign="center" sx={{ mb: 4, color: "#000000ad" }}>
        We are expanding our team! Click "Apply" to submit your application for any open position.
      </Typography>

      <Grid container spacing={4}>
        {staffRoles.map((role, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Paper
              elevation={3}
              sx={{
                p: 2,
                height: "100%",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
              }}
            >
              {/* icon + job title */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Box
                  component="img"
                  src={roleImages[role.title]}
                  alt={role.title}
                  sx={{
                    width: 40,
                    height: 40,
                    mr: 1.5,
                  }}
                />
                <Typography variant="h5" sx={{ color: "#2c83d0e1", fontWeight: 600 }}>
                  {role.title}
                </Typography>
              </Box>

              {/* job description */}
              <Typography variant="body1" sx={{ mb: 2, color: "#333" }}>
                {role.description}
              </Typography>

              {/* apply btn */}
              <Button variant="contained" fullWidth onClick={() => handleOpenModal(role.title)}>
                Apply
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Application open={openModal} handleClose={handleCloseModal} role={selectedRole} />
    </Box>
  );
};

export default Name4;
