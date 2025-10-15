import { useState } from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import API from "../../../lib/api";
import { useRouter } from "next/router";

export default function VendorRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    business_name: "",
    phone: "",
    address: "",
  });
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const reqData = {
            ...form,
            role: "vendor"
        }
      await API.post("/auth/register", JSON.stringify(reqData));
      alert("Vendor registered successfully!");
      router.push("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Typography variant="h4" gutterBottom>Vendor Registration</Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField name="name" label="Owner Name" fullWidth margin="normal" onChange={handleChange} />
        <TextField name="email" label="Email" fullWidth margin="normal" onChange={handleChange} />
        <TextField name="password" label="Password" type="password" fullWidth margin="normal" onChange={handleChange} />
        <TextField name="business_name" label="Business Name" fullWidth margin="normal" onChange={handleChange} />
        <TextField name="phone" label="Phone" fullWidth margin="normal" onChange={handleChange} />
        <TextField name="address" label="Address" fullWidth margin="normal" onChange={handleChange} />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Register</Button>
      </Box>
    </Container>
  );
}
