import React from "react"
import { Card, CardContent } from "@mui/material"
import { useTheme } from "../../contexts/ThemeContext"

const ChartCard = ({ children, height = 350, sx = {} }) => {
  const { darkMode } = useTheme()

  return (
    <Card
      sx={{
        height,
        backgroundColor: darkMode ? "#FFFFFF0D" : "#f8fafc",
        cursor: "pointer",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        },
        ...sx,
      }}
    >
      <CardContent sx={{ p: 2.5, height: "100%" }}>
        {children}
      </CardContent>
    </Card>
  )
}

export default ChartCard
