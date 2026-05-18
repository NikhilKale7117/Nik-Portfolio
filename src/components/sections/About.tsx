import { Container, Typography } from "@mui/material";
export default function About() {
  return (
    <Container sx={{ py: 2, backgroundColor: "lightblue" }}>
      <Typography variant="h4">About</Typography>
      <Typography>
        Frontend developer focused on React and scalable UI architecture.
      </Typography>
    </Container>
  );
}
