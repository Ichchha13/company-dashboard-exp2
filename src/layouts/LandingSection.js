import { Container, Grid, Typography, Box } from "@mui/material";

function LandingSection() {
  return (
    <Container maxWidth="lg">
      {/* Heading Section */}
      <Box sx={{ my: 4, textAlign: "center" }}>
        <Typography variant="h3" gutterBottom>
          Company Employee Dashboard
        </Typography>
        <Typography color="text.secondary">
          A simple and responsive dashboard built using Material UI
        </Typography>
      </Box>

      {/* Responsive Content Section */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            About the Company
          </Typography>
          <Typography>
            This dashboard helps manage employees, projects, and attendance
            using a clean and responsive user interface.
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Our Services
          </Typography>
          <Typography>
            The system provides quick access to employee data, project details,
            and administrative tools in one place.
          </Typography>
        </Grid>
      </Grid>
    </Container>
  );
}

export default LandingSection;
