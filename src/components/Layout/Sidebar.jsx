import { List, ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <List sx={{ width: 200, bgcolor: "#f4f4f4", height: "100vh" }}>
      <ListItemButton component={Link} to="/dashboard">
        <ListItemText primary="Dashboard" />
      </ListItemButton>

      <ListItemButton component={Link} to="/users">
        <ListItemText primary="Users" />
      </ListItemButton>

      <ListItemButton component={Link} to="/products">
        <ListItemText primary="Products" />
      </ListItemButton>
    </List>
  );
}
