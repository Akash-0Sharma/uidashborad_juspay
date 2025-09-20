import React from "react"
import { Box, Typography } from "@mui/material"
import { useTheme } from "../../contexts/ThemeContext"

const LegendItem = ({ color, label, value, sx = {} }) => {
  const { darkMode } = useTheme()

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, ...sx }}>
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
      <Typography
        variant="body2"
        sx={{
          fontSize: "0.8rem",
          color: darkMode ? "#ffffff" : "#374151",
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={600}
        sx={{
          fontSize: "0.8rem",
          color: darkMode ? "#ffffff" : "#374151",
        }}
      >
        {value}
      </Typography>
    </Box>
  )
}

export default LegendItem
