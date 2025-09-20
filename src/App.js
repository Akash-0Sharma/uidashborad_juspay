import React, { useState, useCallback, useMemo } from "react"
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  useMediaQuery,
  useTheme as useMuiTheme,
} from "@mui/material"
import { lightTheme, darkTheme } from "./theme"
import { ThemeContextProvider, useTheme } from "./contexts/ThemeContext"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import RightSidebar from "./components/RightSidebar"
import StatsCards from "./components/StatsCards"
import Charts from "./components/Charts"
import OrderListPage from "./pages/OrderListPage"

const AppContent = () => {
  const { darkMode } = useTheme()
  const muiTheme = useMuiTheme()
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"))
  const [activePage, setActivePage] = useState("Default")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false)

  const handleSidebarNavigation = useCallback((selectedMenuItem) => {
    if (selectedMenuItem === "Default") {
      setActivePage("Default")
    } else if (selectedMenuItem === "eCommerce") {
      setActivePage("eCommerce")
    } else {
      setActivePage("Default")
    }
  }, [])

  const handleMenuClick = useCallback(() => {
    setSidebarOpen(true)
  }, [])

  const handleSidebarClose = useCallback(() => {
    setSidebarOpen(false)
  }, [])

  const currentTheme = useMemo(() => {
    return darkMode ? darkTheme : lightTheme
  }, [darkMode])

  const renderPageContent = useMemo(() => {
    const pageComponents = {
      Default: <OrderListPage />,
      eCommerce: (
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            backgroundColor: "background.default",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
            eCommerce
          </Typography>
          <StatsCards />
          <Charts />
        </Box>
      ),
    }
    return pageComponents[activePage] || pageComponents.Default
  }, [activePage])

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          transition: "background-color 0.3s ease, color 0.3s ease",
          backgroundColor: "background.default",
        }}
      >
        <Sidebar
          onMenuClick={handleSidebarNavigation}
          activePage={activePage}
          open={sidebarOpen}
          onClose={handleSidebarClose}
        />
        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
          <Header currentPage={activePage} onMenuClick={handleMenuClick} />
          <Box sx={{ display: "flex", flexGrow: 1 }}>
            <Box sx={{ flexGrow: 1 }}>{renderPageContent}</Box>
            {activePage === "eCommerce" && !isMobile && <RightSidebar />}
            {activePage === "eCommerce" && isMobile && (
              <RightSidebar
                open={rightSidebarOpen}
                onClose={() => setRightSidebarOpen(false)}
              />
            )}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

function App() {
  return (
    <ThemeContextProvider>
      <AppContent />
    </ThemeContextProvider>
  )
}

export default App
