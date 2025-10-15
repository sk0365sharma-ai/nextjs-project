import { useEffect, useState } from "react";
import API from "../lib/api";
import { Container, Grid, Card, CardContent, Typography } from "@mui/material";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    API.get("/categories").then(res => setCategories(res.data));
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Our Categories</Typography>
      <Grid container spacing={2}>
        {categories.map(cat => (
          <Grid item xs={12} sm={6} md={4} key={cat.id}>
            <Card sx={{ p: 2, textAlign: "center" }}>
              <CardContent>
                <Typography variant="h6">{cat.name}</Typography>
                <Typography variant="body2">{cat.description || ""}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
