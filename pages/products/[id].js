import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  CircularProgress,
  Paper,
} from "@mui/material";
import API from "../../lib/api"; // your axios or fetch wrapper

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const res = await API.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h5">Product not found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 6 }, backgroundColor: "#fafafa", minHeight: "100vh" }}>
      <Grid container spacing={4}>
        {/* Images Section */}
        <Grid item xs={12} md={6}>
          {product.images && product.images.length > 0 ? (
            <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
              <CardMedia
                component="img"
                image={product.images[0]}
                alt={product.name}
                sx={{ height: 400, objectFit: "cover" }}
              />
            </Card>
          ) : (
            <Paper
              elevation={0}
              sx={{
                height: 400,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#eee",
                borderRadius: 3,
              }}
            >
              <Typography>No image available</Typography>
            </Paper>
          )}
        </Grid>

        {/* Product Info Section */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            {product.name}
          </Typography>
          <Typography variant="subtitle1" gutterBottom color="text.secondary">
            Category: {product.Category?.name || "Uncategorized"}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            ₹{product.price}
          </Typography>
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Vendor: {product.Vendor?.name || "Unknown"}
          </Typography>

          <Box mt={4}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => router.push(`/booking?product=${product.id}`)}
            >
              Book Now
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Additional images */}
      {product.images && product.images.length > 1 && (
        <Box mt={6}>
          <Typography variant="h6" gutterBottom>
            More Images
          </Typography>
          <Grid container spacing={2}>
            {product.images.slice(1).map((img, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Card>
                  <CardMedia
                    component="img"
                    height="140"
                    image={img}
                    alt={`Image ${index + 1}`}
                    sx={{ objectFit: "cover" }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}
