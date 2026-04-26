import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import TopBar from "./Topbar";

function Layout() {
  return (
    <Box>
      <TopBar />
      <Box mt={1}>
        <Box maxWidth="1200px" mx="auto" px={2}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default Layout;