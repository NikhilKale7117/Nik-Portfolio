import { AppBar, Toolbar, Typography, Button } from "@mui/material";
export default function Navbar() {
  return (
    <AppBar position="sticky" sx={{ backgroundColor: "skyblue" }}>
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>Nik Portfolio</Typography>
        <Button color="inherit">Projects</Button>
      </Toolbar>
    </AppBar>
  );
}
