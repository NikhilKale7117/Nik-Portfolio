import { AppBar, Toolbar, Typography, Button } from "@mui/material";
export default function Navbar() {
  return (
    <AppBar position="sticky" sx={{ backgroundColor: "gold" }}>
      <Toolbar>
        <Typography sx={{ flexGrow: 1, color: "black", fontWeight: "bold" }}>
          Nik Portfolio
        </Typography>
        <Button sx={{ border: "1px solid black" }}>Projects</Button>
      </Toolbar>
    </AppBar>
  );
}
