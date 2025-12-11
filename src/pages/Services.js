import React from 'react';
import { Typography, Box, ImageList, ImageListItem, ImageListItemBar } from '@mui/material';

const Name1 = () => {
  const photos = [
    { img: "/images/BirdieHike.jpeg", title: "Hikes!" },
    { img: "/images/Birdie.jpg", title: "Playing in the snow!" },
    { img: "/images/RockoRaincoat.jpeg", title: "Braving the Rain!" },
    { img: "/images/baby.jpg", title: "Keeping distance!" }
  ];

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Our Pet Sitting Services
      </Typography>

      <Typography sx={{ mb: 4 }}>
        We'll take care of your pets per your request!
      </Typography>

      <Typography variant="h5" gutterBottom>
        Photo Gallery
      </Typography>

      <ImageList
        cols={2}
        gap={16}
        sx={{
          maxWidth: 700,
          width: "100%",
        }}
      >
        {photos.map((item, index) => (
          <ImageListItem key={index}>
            <img
              src={item.img}
              alt={item.title}
              loading="lazy"
              style={{
                borderRadius: "12px",
                width: "100%",
                height: "260px",   // ⭐ taller
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            <ImageListItemBar
              title={item.title}
              position="below"
              sx={{ textAlign: "center" }}
            />
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
};

export default Name1;
