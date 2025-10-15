import { useRouter } from "next/router";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API from "../lib/api";

export default function BookingPage() {
  const router = useRouter();
  const { product } = router.query;
  const [form, setForm] = useState({ name: "", email: "", date: "", guests: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/bookings", { ...form, product_id: product });
    alert("Booking request sent!");
    router.push("/");
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 6 }}>
      <Typography variant="h4" gutterBottom>
        Book Product
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Your Name" name="name" fullWidth sx={{ mb: 2 }} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <TextField label="Email" name="email" fullWidth sx={{ mb: 2 }} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <TextField label="Event Date" name="date" type="date" fullWidth sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <TextField label="Guests Count" name="guests" type="number" fullWidth sx={{ mb: 2 }} onChange={(e) => setForm({ ...form, guests: e.target.value })} />
        <Button variant="contained" color="primary" type="submit">
          Submit Booking
        </Button>
      </form>
    </Box>
  );
}
