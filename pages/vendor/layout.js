import React from "react";
import { useRouter } from "next/router";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  CssBaseline,
  Divider,
} from "@mui/material";
import {
  Dashboard,
  Store,
  BookOnline,
  Person,
  Settings,
} from "@mui/icons-material";
import { useAuth } from "../../lib/auth";

const drawerWidth = 240;

const vendorMenu = [
  { text: "Dashboard", icon: <Dashboard />, path: "/vendor" },
  { text: "My Products", icon: <Store />, path: "/vendor/products" },
  { text: "Bookings", icon: <BookOnline />, path: "/vendor/bookings" },
  { text: "Profile", icon: <Person />, path: "/vendor/profile" },
  { text: "Settings", icon: <Settings />, path: "/vendor/settings" },
];

export default function VendorLayout({ children }) {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Topbar */}
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          backgroundColor: "#2196f3",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            {user ? `Vendor: ${user.name}` : "Vendor Dashboard"}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#f9f9f9",
          },
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            {user ? `Vendor: ${user.name}` : "Vendor Dashboard"}
          </Typography>
        </Toolbar>
        {/* <Toolbar /> */}
        <Divider />
        <List>
          {vendorMenu.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                selected={router.pathname === item.path}
                onClick={() => router.push(item.path)}
              >
                <ListItemIcon sx={{ color: "#2196f3" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Page content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#fafafa",
          p: 3,
          minHeight: "100vh",
          mt: 8,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
