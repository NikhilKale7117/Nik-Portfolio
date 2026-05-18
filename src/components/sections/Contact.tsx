import { Container, Typography } from "@mui/material";
export default function Contact() {
  return (
    <Container sx={{ py: 2, backgroundColor: "lightgray" }}>
      <Typography variant="h4">Contact</Typography>
      <Typography>Email: your@email.com</Typography>
    </Container>
  );
}
