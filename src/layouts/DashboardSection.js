import { useState } from "react";
import { Container, IconButton, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import Sidebar from "../components/Sidebar";

import DashboardOverview from "../dashboardPages/DashboardOverview";
import Employees from "../dashboardPages/Employees";
import Projects from "../dashboardPages/Projects";
import Attendance from "../dashboardPages/Attendance";

function DashboardSection() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState("overview");

  const renderView = () => {
    if (view === "overview") return <DashboardOverview />;
    if (view === "employees") return <Employees />;
    if (view === "projects") return <Projects />;
    if (view === "attendance") return <Attendance />;
  };

  return (
    <>
      <Box sx={{ p: 2 }}>
        <IconButton onClick={() => setSidebarOpen(true)}>
          <MenuIcon />
        </IconButton>
      </Box>

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        setView={(v) => {
          setView(v);
          setSidebarOpen(false);
        }}
      />

      <Container sx={{ mt: 2 }}>{renderView()}</Container>
    </>
  );
}

export default DashboardSection;
