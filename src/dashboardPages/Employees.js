import { Typography, Card, CardContent } from "@mui/material";

function Employees() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Employees</Typography>
        <Typography color="text.secondary">
          List of company employees (dummy data).
        </Typography>
      </CardContent>
    </Card>
  );
}

export default Employees;
