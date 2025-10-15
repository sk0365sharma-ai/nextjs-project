import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  InputLabel,
  FormControl,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import API from "../../lib/api";
import { useAuth } from "../../lib/auth";
import VendorLayout from "./layout";

export default function VendorProducts() {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    description: "",
    price: "",
    images: [],
  });

  useEffect(() => {
    API.get("/categories").then((res) => setCategories(res.data));
    if (user) {
      API.get(`/products?vendor=${user.id}`).then((res) => setProducts(res.data));
    }
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/products", form);
      setProducts([...products, data]);
      setForm({ name: "", category_id: "", description: "", price: "", images: [] });
    } catch (err) {
      alert("Error adding product");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await API.delete(`/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <VendorLayout>
      <Typography variant="h4" gutterBottom>
        Manage My Products
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4, p: 3, border: "1px solid #ddd", borderRadius: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField label="Product Name" name="name" value={form.name} onChange={handleChange} fullWidth required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select name="category_id" value={form.category_id} onChange={handleChange}>
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description"
              name="description"
              multiline
              rows={3}
              fullWidth
              value={form.description}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Price" name="price" type="number" fullWidth value={form.price} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Image URLs (comma separated)"
              fullWidth
              value={form.images.join(", ")}
              onChange={(e) => setForm({ ...form, images: e.target.value.split(",").map((url) => url.trim()) })}
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" type="submit">
              Add Product
            </Button>
          </Grid>
        </Grid>
      </Box>

      <Grid container spacing={2}>
        {products.map((prod) => (
          <Grid item xs={12} sm={6} md={4} key={prod.id}>
            <Card>
              {prod.images?.[0] && (
                <CardMedia component="img" height="160" image={prod.images[0]} alt={prod.name} />
              )}
              <CardContent>
                <Typography variant="h6">{prod.name}</Typography>
                <Typography variant="body2">{prod.Category?.name}</Typography>
                <Typography variant="body2">₹{prod.price}</Typography>
              </CardContent>
              <IconButton color="error" onClick={() => handleDelete(prod.id)}>
                <Delete />
              </IconButton>
            </Card>
          </Grid>
        ))}
      </Grid>
    </VendorLayout>
  );
}
