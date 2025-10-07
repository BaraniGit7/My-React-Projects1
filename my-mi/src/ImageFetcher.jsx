import { useState, useEffect } from "react";
import { Grid, Box, Typography } from "@mui/material";

const Images = () => {
  const [image, setImage] = useState([]);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setImage(data.products);
      } catch (err) {
        console.error("Failed to Load Images", err);
      }
    };
    fetchImage();
  }, []);

  return (
    <Grid container spacing={2}>
      {image.map((img) => (
        <Grid item key={img.id} md={4}>
          <Box
            sx={{
              border: "2px solid rgba(231, 201, 201, 1)",
              borderRadius: "5px",
              overflow: "hidden",
              padding: "100px",
            }}
          >
            <img
              src={img.thumbnail}
              alt={img.title}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "4px",
                padding:"5px"
              }}
            />
            <Typography variant="h6" mt={2}>
              Name: {img.title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Price: ${img.price}
            </Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default Images;
