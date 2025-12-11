//Application.js
import React, { useState } from "react";
import { Box, Typography, Modal, TextField, Button } from "@mui/material";

const Application = ({ open, handleClose, role }) => {
  const [resume, setResume] = useState(null);

  const handleResumeChange = (e) => setResume(e.target.files[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application submitted for ${role}`);
    handleClose();
    setResume(null);
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 450,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h6">Application for {role}</Typography>
        <TextField label="Full Name" required fullWidth />
        <TextField label="Email" type="email" required fullWidth />
        <TextField label="Cover Letter / Message" multiline rows={4} required fullWidth />
        <Button variant="outlined" component="label">
          Upload Resume
          <input type="file" hidden onChange={handleResumeChange} />
        </Button>
        {resume && <Typography>Selected File: {resume.name}</Typography>}
        <Button type="submit" variant="contained" color="primary">
          Submit Application
        </Button>
        <Button onClick={handleClose} color="secondary">
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};

export default Application;
