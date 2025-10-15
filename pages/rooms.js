import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  TextField,
  MenuItem,
  Box,
} from "@mui/material";

export default function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    status: "",
    type: "",
    minPrice: "",
    maxPrice: "",
  });

  const fetchRooms = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/rooms/status", {
        params: filters,
      });
      setRooms(res.data);
    } catch (err) {
      console.error("Error loading rooms:", err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApplyFilters = () => {
    fetchRooms();
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom textAlign="center">
        Room Status Dashboard
      </Typography>

      {/* 🔍 Filters */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "center",
          mb: 4,
          backgroundColor: "#f9f9f9",
          p: 2,
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <TextField
          select
          label="Status"
          name="status"
          value={filters.status}
          onChange={handleFilterChange}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Occupied">Occupied</MenuItem>
          <MenuItem value="Vacant">Vacant</MenuItem>
        </TextField>

        <TextField
          label="Room Type"
          name="type"
          value={filters.type}
          onChange={handleFilterChange}
          sx={{ minWidth: 150 }}
        />

        <TextField
          label="Min Price"
          name="minPrice"
          type="number"
          value={filters.minPrice}
          onChange={handleFilterChange}
          sx={{ minWidth: 120 }}
        />

        <TextField
          label="Max Price"
          name="maxPrice"
          type="number"
          value={filters.maxPrice}
          onChange={handleFilterChange}
          sx={{ minWidth: 120 }}
        />

        <Button variant="contained" color="primary" onClick={handleApplyFilters}>
          Apply Filters
        </Button>
      </Box>

      {/* 🏨 Room Cards */}
      <Grid container spacing={3}>
        {rooms.length > 0 ? (
          rooms.map((room) => (
            <Grid item xs={12} sm={6} md={4} key={room.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  borderLeft: `8px solid ${
                    room.status === "Occupied" ? "#e53935" : "#43a047"
                  }`,
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={room.imageUrl || "/default-room.jpg"}
                  alt={room.name}
                />
                <CardContent>
                  <Typography variant="h6">{room.name}</Typography>
                  <Typography color="text.secondary">{room.type}</Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {room.description || "No description available."}
                  </Typography>
                  <Typography sx={{ mt: 1, fontWeight: "bold" }}>
                    Price: ${room.price} / night
                  </Typography>
                  <Typography
                    sx={{
                      mt: 1,
                      color: room.status === "Occupied" ? "red" : "green",
                      fontWeight: "bold",
                    }}
                  >
                    Status: {room.status}
                  </Typography>
                </CardContent>
                <CardActions>
                  {room.status === "Vacant" ? (
                    <Button
                      variant="contained"
                      fullWidth
                      href={`/book/${room.id}`}
                    >
                      Book Now
                    </Button>
                  ) : (
                    <Button variant="outlined" fullWidth disabled>
                      Occupied
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography sx={{ mt: 5, width: "100%", textAlign: "center" }}>
            No rooms found.
          </Typography>
        )}
      </Grid>
    </Container>
  );
}
