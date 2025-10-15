import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import VendorLayout from "./layout";

export default function VendorDashboard() {
  return (
    <VendorLayout>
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
    </VendorLayout>
  );
}
