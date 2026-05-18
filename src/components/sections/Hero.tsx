import { Container, Typography } from "@mui/material";
export default function Hero() {
  return (
    <Container sx={{ py: 2, backgroundColor: "lightgreen" }}>
      <Typography variant="h2">Hi, I'm Nik</Typography>
      <Typography>React + MUI Developer</Typography>
    </Container>
  );
}
