import AdminLayout from "./layout";
import {
  Container,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import API from "../../lib/api";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", slug: "", description: "" });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    API.get("/categories").then((res) => setCategories(res.data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) await API.put(`/categories/${form.id}`, form);
      else await API.post("/categories", form);
      const res = await API.get("/categories");
      setCategories(res.data);
      setForm({ id: null, name: "", slug: "", description: "" });
      setIsEditing(false);
    } catch (err) {
      alert("Error saving category");
    }
  };

  const handleEdit = (cat) => {
    setForm(cat);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    await API.delete(`/categories/${id}`);
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <AdminLayout>
      <Typography variant="h4" gutterBottom>
        Category Management
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4, p: 3, border: "1px solid #ddd", borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          {isEditing ? "Edit Category" : "Add Category"}
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Name" name="name" value={form.name} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Slug" name="slug" value={form.slug} onChange={handleChange} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Description" name="description" value={form.description} onChange={handleChange} />
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained">{isEditing ? "Update" : "Add"}</Button>
          </Grid>
        </Grid>
      </Box>

      <Grid container spacing={2}>
        {categories.map((cat) => (
          <Grid item xs={12} sm={6} md={4} key={cat.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{cat.name}</Typography>
                <Typography variant="body2" color="text.secondary">{cat.slug}</Typography>
                <Box sx={{ mt: 1 }}>
                  <IconButton onClick={() => handleEdit(cat)} color="primary"><Edit /></IconButton>
                  <IconButton onClick={() => handleDelete(cat.id)} color="error"><Delete /></IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </AdminLayout>
  );
}
