import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import API from "../lib/api";
import { Container, Grid, Card, CardMedia, CardContent, Typography } from "@mui/material";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const router = useRouter();
  const { category } = router.query;

  useEffect(() => {
    if (category) {
      API.get(`/products?category=${category}`).then(res => setProducts(res.data));
    }
  }, [category]);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Products</Typography>
      <Grid container spacing={2}>
        {products.map(prod => (
          <Grid item xs={12} sm={6} md={4} key={prod.id}>
            <Card>
              {prod.images && prod.images[0] && (
                <CardMedia component="img" height="160" image={prod.images[0]} alt={prod.name} />
              )}
              <CardContent>
                <Typography variant="h6">{prod.name}</Typography>
                <Typography variant="body2">{prod.Category?.name}</Typography>
                <Typography variant="body2">₹{prod.price}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
