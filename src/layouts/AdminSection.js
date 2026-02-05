import { Grid, Paper, Typography } from "@mui/material";

function AdminSection() {
  return (
    <Grid container spacing={3} sx={{ p: 3 }}>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">HR Panel</Typography>
          <Typography color="text.secondary">
            Manage employee records
          </Typography>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Finance Panel</Typography>
          <Typography color="text.secondary">
            Salary and expenses
          </Typography>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Reports Panel</Typography>
          <Typography color="text.secondary">
            Company performance reports
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default AdminSection;
