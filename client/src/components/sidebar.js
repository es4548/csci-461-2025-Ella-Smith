import React from 'react';
import { Box, List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <Box
      sx={{
        width: 200,
        bgcolor: '#ecb3e6ff',
        color: '#0e0101ff',
        height: '100vh',
        paddingTop: 2,
      }}
    >
      <Typography variant="h6" align="center" gutterBottom>
        My Website
      </Typography>
      <List>
        {['home','name1','name2','name3','name4','signup'].map((text,index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton component={Link} to={text === 'home' ? '/' : `/${text}`}>
              <ListItemText primary={text.charAt(0).toUpperCase() + text.slice(1)} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
