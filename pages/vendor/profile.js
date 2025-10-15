import React from "react";
import { Typography } from "@mui/material";
import VendorLayout from "./layout";

export default function VendorProfile() {
  return (
    <VendorLayout>
      <Typography variant="h4" gutterBottom>
        Profile Settings
      </Typography>
      <Typography>Vendor info, business name, and contact details will go here.</Typography>
    </VendorLayout>
  );
}
