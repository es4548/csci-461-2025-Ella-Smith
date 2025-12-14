import React from "react";
import { Box, Typography, Stack, Link } from "@mui/material";
import logo from "../assets/pawsitively_golden.png"; // Make sure this path is correct

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#9372887a",
        color: "#0e0101ff",
        padding: "2rem",
        mt: "auto",
      }}
    >
      {/* Logo centered */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
        <img
          src={logo}
          alt="Logo"
          style={{ maxHeight: "150px", objectFit: "contain" }} // bigger logo
        />
      </Box>

      {/* Mission statement centered under the logo */}
      <Box sx={{ textAlign: "center", mb: 3 }}>
        <Typography maxWidth={600} mx="auto">
          The mission of Pawsitively Golden is to take care of your pets exactly as you would, while you’re away from home. 
        </Typography>
      </Box>

      {/* Contact info aligned to the right */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Box>
          <Typography variant="subtitle1" fontWeight="bold">
            Contact Us
          </Typography>
          <Typography>
            Email: <Link href="mailto:pawstive@pg.com">pawsitive@pg.com</Link>
          </Typography>
          <Typography>
            Phone: <Link href="tel:+1234567890">(123) 456-7890</Link>
          </Typography>
          <Typography>Address: 123 Main Street, City, State</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
