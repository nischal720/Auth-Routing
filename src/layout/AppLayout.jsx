import { ThemeProvider } from "@emotion/react";
import { Box, CssBaseline } from "@mui/material";
import React, { useState } from "react";
import Sidebar from "../scenes/global/Sidebar";
import { ColorModeContext, useMode } from "../theme";
import Topbar from "../scenes/global/Topbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: "flex", height: "100vh" }}>
          {isSidebar && <Sidebar isSidebar={isSidebar} />}

          {/* Main Content Area */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
              overflow: "hidden",
            }}
          >
            <Topbar setIsSidebar={setIsSidebar} />
            <Box
              sx={{
                flexGrow: 1,
                overflowY: "auto",
                padding: 2,
              }}
            >
              <Outlet />
            </Box>
            <footer style={{ backgroundColor: "#000", color: "#fcfcfc" }}>
              {/* <div>This is Footer</div> */}
            </footer>
          </Box>
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default AppLayout;
