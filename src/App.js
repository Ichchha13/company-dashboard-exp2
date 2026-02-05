import { useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";

import Navbar from "./components/Navbar";
import LandingSection from "./layouts/LandingSection";
import DashboardSection from "./layouts/DashboardSection";
import AdminSection from "./layouts/AdminSection";

import { lightTheme, darkTheme } from "./theme/theme";

function App() {
  const [currentPage, setCurrentPage] = useState("intro");
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  const renderPage = () => {
    if (currentPage === "intro") return <LandingSection />;
    if (currentPage === "dashboard") return <DashboardSection />;
    if (currentPage === "admin") return <AdminSection />;
  };

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />

      <Navbar
        setCurrentPage={setCurrentPage}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      {renderPage()}
    </ThemeProvider>
  );
}

export default App;
