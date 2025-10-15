import React, { useEffect, useState } from "react";
import {
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  CircularProgress,
  Box,
  Chip,
  Button,
  Stack,
} from "@mui/material";
import VendorLayout from "./layout";
import API from "../../lib/api";
import { useAuth } from "../../lib/auth";

export default function VendorBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    if (!user) return;
    try {
      const resData = {
        user_id: `${user.id}`
      }
      const res = await API.post(`/vendor/bookings`, resData);
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const updateStatus = async (id, newStatus) => {
    try {
      await API.put(`/vendor/bookings/${id}/status`, {
        status: newStatus,
        vendorId: user.id,
      });
      // Refresh bookings after update
      fetchBookings();
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status");
    }
  };

  if (loading)
    return (
      <VendorLayout>
        <Box display="flex" justifyContent="center" mt={10}>
          <CircularProgress />
        </Box>
      </VendorLayout>
    );

  return (
    <VendorLayout>
      <Typography variant="h4" gutterBottom>
        My Bookings
      </Typography>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell>#</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Guests</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No bookings yet
                </TableCell>
              </TableRow>
            ) : (
              bookings.map((b, i) => (
                <TableRow key={b.id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell>
                    {b.Customer?.name}
                    <br />
                    <Typography variant="caption" color="text.secondary">
                      {b.Customer?.email}
                    </Typography>
                  </TableCell>
                  <TableCell>{b.Product?.name}</TableCell>
                  <TableCell>{new Date(b.date).toLocaleDateString()}</TableCell>
                  <TableCell>{b.guests}</TableCell>
                  <TableCell>
                    <Chip
                      label={b.status || "Pending"}
                      color={
                        b.status === "Confirmed"
                          ? "success"
                          : b.status === "Cancelled"
                          ? "error"
                          : "warning"
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="contained"
                        size="small"
                        color="success"
                        disabled={b.status === "Confirmed"}
                        onClick={() => updateStatus(b.id, "Confirmed")}
                      >
                        Confirm
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        color="error"
                        disabled={b.status === "Cancelled"}
                        onClick={() => updateStatus(b.id, "Cancelled")}
                      >
                        Cancel
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </VendorLayout>
  );
}
