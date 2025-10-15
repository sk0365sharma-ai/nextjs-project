import { useEffect, useState } from "react";
import axios from "axios";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Box,
  Paper,
  TextField,
  InputAdornment,
} from "@mui/material";

import SearchIcon from '@mui/icons-material/Search';
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import API from "../lib/api";

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    start: "",
    end: "",
    guests: 1,
  });

 const fetchRooms = async () => {
    try {
      const res = await API.get("rooms", {
        params: filters.start ? filters : {},
      });
      setRooms(res.data);
    } catch (err) {
      console.log("Error loading rooms", err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleSearch = () => {
    if (!filters.start || !filters.end)
      return alert("Please select check-in and check-out dates");
    fetchRooms();
  };

  return (
    <Box>
      {/* 🔝 Navbar */}
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            GrandStay Hotels
          </Typography>
          <Button color="inherit" href="/">
            Home
          </Button>
          <Button color="inherit" href="#about">
            About
          </Button>
          <Button color="inherit" href="#services">
            Services
          </Button>
          <Button color="inherit" href="#rooms">
            Rooms
          </Button>
          <Button color="inherit" href="#contact">
            Contact
          </Button>
          <Button color="inherit" href="/login">
            Login
          </Button>
          <Button color="inherit" href="/register">
            Register
          </Button>
        </Toolbar>
      </AppBar>

      {/* 🖼️ Hero Banner */}
      <Box
        sx={{
          backgroundImage: "url('/hotel-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Box sx={{ backgroundColor: "rgba(0,0,0,0.5)", p: 5, borderRadius: 2 }}>
          <Typography variant="h3" fontWeight="bold">
            Luxury Redefined at GrandStay
          </Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>
            Experience world-class comfort and unforgettable events
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            href="#rooms"
            sx={{ mt: 3 }}
          >
            Explore Rooms
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: "rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Box sx={{ p: 5, borderRadius: 2, width: "90%", maxWidth: 800 }}>
          <Typography variant="h3" fontWeight="bold">
            Find Your Perfect Stay
          </Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>
            Choose your dates and number of guests
          </Typography>

          {/* 🔍 Search Bar */}
          <Box
            sx={{
              mt: 4,
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <TextField
              type="date"
              label="Check-in"
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarMonthIcon />
                  </InputAdornment>
                ),
              }}
              value={filters.start}
              onChange={(e) => setFilters({ ...filters, start: e.target.value })}
              sx={{ backgroundColor: "white", borderRadius: 1, minWidth: 180 }}
            />
            <TextField
              type="date"
              label="Check-out"
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarMonthIcon />
                  </InputAdornment>
                ),
              }}
              value={filters.end}
              onChange={(e) => setFilters({ ...filters, end: e.target.value })}
              sx={{ backgroundColor: "white", borderRadius: 1, minWidth: 180 }}
            />
            <TextField
              type="number"
              label="Guests"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PeopleIcon />
                  </InputAdornment>
                ),
              }}
              value={filters.guests}
              onChange={(e) => setFilters({ ...filters, guests: e.target.value })}
              sx={{ backgroundColor: "white", borderRadius: 1, minWidth: 120 }}
            />
            <Button
              variant="contained"
              color="secondary"
              size="large"
              startIcon={<SearchIcon />}
              onClick={handleSearch}
            >
              Search
            </Button>
          </Box>
        </Box>
      </Box>

      {/* 🏨 Rooms Section */}
      <Container sx={{ mt: 8 }} id="rooms">
        <Typography variant="h4" gutterBottom textAlign="center">
          Available Rooms & Banquets
        </Typography>
        <Grid container spacing={3}>
          {rooms.map((room) => (
            <Grid item xs={12} sm={6} md={4} key={room.id}>
              <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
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
                    {room.description || "A comfortable stay awaits you."}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    ${room.price} / night
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    fullWidth
                    href={`/book/${room.id}`}
                  >
                    Book Now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 🧾 Services Section */}
      <Box
        id="services"
        sx={{
          mt: 10,
          py: 8,
          backgroundColor: "#f5f5f5",
          textAlign: "center",
        }}
      >
        <Typography variant="h4" gutterBottom>
          Our Services
        </Typography>
        <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
          {[
            { title: "Luxury Rooms", desc: "Spacious, modern, and elegant rooms designed for your comfort." },
            { title: "Banquet Halls", desc: "Perfect venues for weddings, parties, and conferences." },
            { title: "Fine Dining", desc: "Taste gourmet dishes crafted by our expert chefs." },
            { title: "24/7 Support", desc: "Round-the-clock service for your peace of mind." },
          ].map((s, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
                <Typography variant="h6">{s.title}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {s.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 👥 Testimonials Section */}
      <Container sx={{ mt: 10 }}>
        <Typography variant="h4" textAlign="center" gutterBottom>
          What Our Guests Say
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {[
            { name: "Alice", text: "The rooms were spotless and the staff were incredibly kind!" },
            { name: "Michael", text: "The banquet service was exceptional. Highly recommended!" },
            { name: "Sara", text: "A truly luxurious stay — can’t wait to come back!" },
          ].map((t, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Paper sx={{ p: 4, borderRadius: 3, textAlign: "center", boxShadow: 2 }}>
                <Typography variant="body1" fontStyle="italic">
                  “{t.text}”
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: "bold" }}>
                  – {t.name}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 🏢 About Section */}
      <Box id="about" sx={{ mt: 10, py: 8, backgroundColor: "#e8f5e9" }}>
        <Container>
          <Typography variant="h4" gutterBottom textAlign="center">
            About GrandStay
          </Typography>
          <Typography variant="body1" textAlign="center" maxWidth="800px" mx="auto">
            GrandStay Hotels combines luxury, comfort, and exceptional service for travelers and event organizers alike.
            With modern rooms, exquisite banquets, and fine dining, we aim to make every moment memorable.
          </Typography>
        </Container>
      </Box>

      {/* 📞 Contact Section */}
      <Box id="contact" sx={{ py: 8, backgroundColor: "#f0f0f0", height: '50vh' }}>
        <Container maxWidth="sm" sx={{ textAlign: "center" }}>
          <Typography variant="h4" gutterBottom>
            Contact Us
          </Typography>
          <Typography variant="body1" gutterBottom>
            Have questions or need help with your booking? Reach out!
          </Typography>
          <TextField label="Your Name" fullWidth sx={{ my: 1 }} />
          <TextField label="Your Email" fullWidth sx={{ my: 1 }} />
          <TextField
            label="Message"
            fullWidth
            multiline
            rows={4}
            sx={{ my: 1 }}
          />
          <Button variant="contained" sx={{ mt: 2 }}>
            Send Message
          </Button>
        </Container>
      </Box>

      {/* ⚙️ Footer */}
      <Box sx={{ py: 3, backgroundColor: "#212121", color: "white", textAlign: "center" }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} GrandStay Hotels. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}


// import React, { useEffect, useState } from "react";
// import API from "../lib/api";
// import { Container, Grid } from "@mui/material";
// import HallCard from "../components/HallCard";

// export default function Home() {
//   const [halls, setHalls] = useState([]);
//   useEffect(() => {
//     API.get("/halls").then(res => setHalls(res.data));
//   }, []);
//   return (
//     <Container>
//       <h1>Search Halls</h1>
//       <Grid container spacing={2}>
//         {halls.map(h => <Grid item xs={12} sm={6} md={4} key={h.id}><HallCard hall={h} /></Grid>)}
//       </Grid>
//     </Container>
//   );
// }
