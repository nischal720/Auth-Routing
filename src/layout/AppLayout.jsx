import { ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import React, { useState } from "react";
import Sidebar from "../scenes/global/Sidebar";
import { ColorModeContext, useMode } from "../theme";
import Topbar from "../scenes/global/Topbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <>
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <div className="app">
            <Sidebar isSidebar={isSidebar} />
          </div>
          <main style={{ maxHeight: "100%",overflowY:"auto" }} className="content">
            <Topbar setIsSidebar={setIsSidebar} />
            <Outlet />
          </main>
        </ThemeProvider>
      </ColorModeContext.Provider>
    </>
  );
};

export default AppLayout;
