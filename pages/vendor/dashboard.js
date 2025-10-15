import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import API from "../../lib/api";
import { useAuth } from "../../lib/auth";
import Layout from "./layout";

export default function VendorDashboard() {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  // form fields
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const urls = e.target.value.split(",").map((url) => url.trim());
    setForm({ ...form, images: urls });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/products", form);
      setProducts([...products, data]);
      setForm({ name: "", category_id: "", description: "", price: "", images: [] });
      alert("Product added successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Error adding product");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      alert("Error deleting product");
    }
  };

  return (
    <Layout>

        <Typography variant="h4" gutterBottom>
                Welcome Vendor 👋
              </Typography>
        
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">My Products</Typography>
                      <Typography variant="h4">12</Typography>
                    </CardContent>
                  </Card>
                </Grid>
        
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">Bookings</Typography>
                      <Typography variant="h4">48</Typography>
                    </CardContent>
                  </Card>
                </Grid>
        
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">Earnings</Typography>
                      <Typography variant="h4">₹1.2L</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
        <Typography variant="h4" gutterBottom>
          Vendor Dashboard
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ p: 3, mb: 4, border: "1px solid #ddd", borderRadius: 2 }}
        >
          <Typography variant="h6" gutterBottom>
            Add New Product
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Product Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Category</InputLabel>
                <Select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                >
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
                fullWidth
                multiline
                label="Description"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Price"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Image URLs (comma separated)"
                value={form.images.join(", ")}
                onChange={handleImageChange}
              />
            </Grid>

            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="primary">
                Add Product
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Typography variant="h5" gutterBottom>
          Your Products
        </Typography>

        <Grid container spacing={2}>
          {products.map((prod) => (
            <Grid item xs={12} sm={6} md={4} key={prod.id}>
              <Card sx={{ position: "relative" }}>
                {prod.images?.[0] && (
                  <CardMedia
                    component="img"
                    height="160"
                    image={prod.images[0]}
                    alt={prod.name}
                  />
                )}
                <CardContent>
                  <Typography variant="h6">{prod.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {prod.Category?.name || ""}
                  </Typography>
                  <Typography variant="body2">₹{prod.price}</Typography>
                </CardContent>
                <IconButton
                  size="small"
                  color="error"
                  sx={{ position: "absolute", top: 5, right: 5 }}
                  onClick={() => handleDelete(prod.id)}
                >
                  <Delete />
                </IconButton>
              </Card>
            </Grid>
          ))}
        </Grid>
    </Layout>
  );
}
