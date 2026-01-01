import { Typography, Box } from "@mui/material";

export default function Dashboard() {
  return (
    <Box>
      <Typography variant="h4">Dashboard</Typography>
      <Typography sx={{ mt: 2 }}>
        Chào mừng bạn đến trang quản trị E-commerce
      </Typography>
    </Box>
  );
}
