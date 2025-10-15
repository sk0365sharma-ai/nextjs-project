import { useRouter } from "next/router";
import { useState } from "react";
import axios from "axios";
import { Container, TextField, Button, Typography, Box } from "@mui/material";

export default function BookRoom() {
  const router = useRouter();
  const { id } = router.query;

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [guests, setGuests] = useState(1);

  const handleBooking = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login first");

    try {
      await axios.post(
        "http://localhost:5000/api/bookings",
        { roomId: id, startDate, endDate, guests },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Booking confirmed!");
      router.push("/");
    } catch (err) {
      alert("Room not available or error");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Typography variant="h5" gutterBottom>
        Book Room #{id}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Start Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <TextField
          label="End Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <TextField
          label="Guests"
          type="number"
          value={guests}
          onChange={(e) => setGuests(parseInt(e.target.value))}
        />
        <Button variant="contained" onClick={handleBooking}>
          Confirm Booking
        </Button>
      </Box>
    </Container>
  );
}
