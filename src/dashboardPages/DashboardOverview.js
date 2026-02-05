import { Grid, Card, CardContent, Typography } from "@mui/material";

function DashboardOverview() {
  return (
    <Grid container spacing={3}>
      {[
        ["Total Employees", "120"],
        ["Active Projects", "8"],
        ["Leaves Today", "5"],
      ].map(([title, value]) => (
        <Grid item xs={12} md={4} key={title}>
          <Card>
            <CardContent>
              <Typography variant="h6">{title}</Typography>
              <Typography color="text.secondary">{value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default DashboardOverview;
