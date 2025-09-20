import React from "react"
import { Typography, Box } from "@mui/material"
import { useTheme } from "../../contexts/ThemeContext"

const ChartTitle = ({ title, children, sx = {} }) => {
  const { darkMode } = useTheme()

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        mb: 2,
        ...sx,
      }}
    >
      <Typography
        variant="body1"
        sx={{
          fontWeight: 600,
          fontSize: "1rem",
          color: darkMode ? "#ffffff" : "#374151",
        }}
      >
        {title}
      </Typography>
      {children}
    </Box>
  )
}

export default ChartTitle
