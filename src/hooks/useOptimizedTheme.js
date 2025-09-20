import { useMemo } from "react"
import { useTheme } from "../contexts/ThemeContext"

export const useOptimizedTheme = () => {
  const { darkMode } = useTheme()

  return useMemo(
    () => ({
      colors: {
        text: {
          primary: darkMode ? "#ffffff" : "#374151",
          secondary: darkMode ? "#ffffff" : "#374151",
          muted: "#9ca3af",
        },
        background: {
          primary: darkMode ? "#1a1a1a" : "#ffffff",
          secondary: darkMode ? "#1f2937" : "#f9fafb",
          card: darkMode ? "#FFFFFF0D" : "#f8fafc",
          hover: darkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.02)",
        },
        border: {
          primary: darkMode ? "#374151" : "#e5e7eb",
          secondary: darkMode ? "#4b5563" : "#d1d5db",
        },
        status: {
          inProgress: "#3b82f6",
          complete: "#10b981",
          pending: "#f59e0b",
          approved: "#8b5cf6",
          rejected: "#ef4444",
        },
      },
      spacing: {
        xs: "0.25rem",
        sm: "0.5rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
      },
      typography: {
        h1: { fontSize: "2rem", fontWeight: 700 },
        h2: { fontSize: "1.5rem", fontWeight: 600 },
        h3: { fontSize: "1.25rem", fontWeight: 600 },
        body1: { fontSize: "1rem", fontWeight: 400 },
        body2: { fontSize: "0.875rem", fontWeight: 400 },
        caption: { fontSize: "0.75rem", fontWeight: 400 },
      },
      shadows: {
        card: "0 1px 3px rgba(0, 0, 0, 0.1)",
        hover: "0 4px 6px rgba(0, 0, 0, 0.1)",
        elevated: "0 10px 15px rgba(0, 0, 0, 0.1)",
      },
      transitions: {
        fast: "0.15s ease",
        normal: "0.3s ease",
        slow: "0.5s ease",
      },
    }),
    [darkMode]
  )
}
