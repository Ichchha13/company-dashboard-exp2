import { Typography, Card, CardContent } from "@mui/material";

function Attendance() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Attendance</Typography>
        <Typography color="text.secondary">
          Attendance summary (Present / Absent).
        </Typography>
      </CardContent>
    </Card>
  );
}

export default Attendance;
