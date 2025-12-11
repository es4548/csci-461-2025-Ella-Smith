/*Footer.js*/
import React from "react";
import { Box, Typography, Stack, Link } from "@mui/material";
import logo from "../assets/pawsitively_golden.png"; 


const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        backgroundColor: "#d3d1eeff",
        color: "#000000ff",
        mt: "auto",
        textAlign: "center",
        py: 2,
      }}
    >
      {/* center logo */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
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
