import React from 'react';
import { Box, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => (
  <Box sx={{ mt: 4, textAlign: 'center' }}>
    <Typography variant="body2">
      <Link component={RouterLink} to="/contact">Contact</Link>
    </Typography>
  </Box>
);

export default Footer;
