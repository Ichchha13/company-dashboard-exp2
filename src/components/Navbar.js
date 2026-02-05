import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

function Navbar({ setCurrentPage, darkMode, toggleTheme }) {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Company Dashboard
        </Typography>

        <Button color="inherit" onClick={() => setCurrentPage("intro")}>
          Intro
        </Button>
        <Button color="inherit" onClick={() => setCurrentPage("dashboard")}>
          Dashboard
        </Button>
        <Button color="inherit" onClick={() => setCurrentPage("admin")}>
          Admin
        </Button>

        <Box sx={{ ml: 2 }}>
          <IconButton color="inherit" onClick={toggleTheme}>
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
