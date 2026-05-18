import { Box, Grid } from "@mui/material";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";

export default function Home() {
  const NAVBAR_HEIGHT = 64;

  return (
    <Grid
      container
      sx={{
        height: "100vh",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Fixed Navbar */}
      <Grid
        size={12}
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: `${NAVBAR_HEIGHT}px`,
          zIndex: 1000,
          bgcolor: "background.paper",
        }}
      >
        <Navbar />
      </Grid>

      {/* Spacer */}
      <Box sx={{ height: `${NAVBAR_HEIGHT}px` }} />

      {/* Scrollable Main Content */}
      <Grid
        container
        spacing={1}
        sx={{
          flex: 1,
          height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
          overflowY: "auto",
          overflowX: "hidden",
          alignContent: "flex-start",
          p: 1,
        }}
      >
        <Grid size={6}>
          <Hero />
        </Grid>
        <Grid size={6}>
          <About />
        </Grid>
        <Grid size={6}>
          <Projects />
        </Grid>
        <Grid size={6}>
          <Contact />
        </Grid>
        <Grid size={6}>
          <Hero />
        </Grid>
        <Grid size={6}>
          <About />
        </Grid>
        <Grid size={6}>
          <Projects />
        </Grid>
        <Grid size={6}>
          <Contact />
        </Grid>
        <Grid size={6}>
          <Hero />
        </Grid>
        <Grid size={6}>
          <About />
        </Grid>
        <Grid size={6}>
          <Projects />
        </Grid>
        <Grid size={6}>
          <Contact />
        </Grid>
        <Grid size={6}>
          <Hero />
        </Grid>
        <Grid size={6}>
          <About />
        </Grid>
        <Grid size={6}>
          <Projects />
        </Grid>
        <Grid size={6}>
          <Contact />
        </Grid>
        {/* repeat */}
      </Grid>
    </Grid>
  );
}
