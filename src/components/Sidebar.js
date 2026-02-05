import { Drawer, List, ListItem, ListItemText } from "@mui/material";

function Sidebar({ open, onClose, setView }) {
  return (
    <Drawer open={open} onClose={onClose}>
      <List sx={{ width: 240 }}>
        <ListItem button onClick={() => setView("overview")}>
          <ListItemText primary="Overview" />
        </ListItem>
        <ListItem button onClick={() => setView("employees")}>
          <ListItemText primary="Employees" />
        </ListItem>
        <ListItem button onClick={() => setView("projects")}>
          <ListItemText primary="Projects" />
        </ListItem>
        <ListItem button onClick={() => setView("attendance")}>
          <ListItemText primary="Attendance" />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Sidebar;
