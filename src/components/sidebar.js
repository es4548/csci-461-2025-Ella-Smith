//sidebar.js
import React from 'react';
import { Box, List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <Box
      sx={{
        width: 200,
        bgcolor: '#766cc4e1',
        color: '#0e0101ff',
        paddingTop: 6,
        height: "calc(100vh-64px)",
        minHeight: "calc(100vh-64px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography variant="h6" align="center" gutterBottom>
        Learn More About Pawsitively Golden!
      </Typography>

      <List sx={{ flexGrow: 1 }}>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/home">
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/Name1">
            <ListItemText primary="Services" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/name2">
            <ListItemText primary="Blog" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/name3">
            <ListItemText primary="Fundraising Info" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/name4">
            <ListItemText primary="Staff" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/signup">
            <ListItemText primary="Account Signup" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );
};

export default Sidebar;