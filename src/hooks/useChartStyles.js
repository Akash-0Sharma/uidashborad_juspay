import { useMemo } from "react"
import { useTheme } from "../contexts/ThemeContext"

export const useChartStyles = () => {
  const { darkMode } = useTheme()

  return useMemo(
    () => ({
      textColor: darkMode ? "#ffffff" : "#374151",
      secondaryTextColor: darkMode ? "#ffffff" : "#374151",
      gridColor: "#9ca3af",
      backgroundColor: darkMode ? "#FFFFFF0D" : "#f8fafc",
      cardHover: {
        transform: "translateY(-2px)",
        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
      },
      transition: "all 0.3s ease",
    }),
    [darkMode]
  )
}
