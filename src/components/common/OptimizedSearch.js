import React, { memo, useCallback } from "react"
import { TextField, InputAdornment } from "@mui/material"
import { Search } from "@mui/icons-material"
import { debounce } from "../../utils/performance"
import { useOptimizedTheme } from "../../hooks/useOptimizedTheme"

const OptimizedSearch = memo(({ 
  value, 
  onChange, 
  placeholder = "Search...", 
  debounceMs = 300,
  sx = {} 
}) => {
  const theme = useOptimizedTheme()

  const debouncedOnChange = useCallback(
    debounce((value) => {
      onChange(value)
    }, debounceMs),
    [onChange, debounceMs]
  )

  const handleChange = useCallback((event) => {
    const newValue = event.target.value
    debouncedOnChange(newValue)
  }, [debouncedOnChange])

  return (
    <TextField
      fullWidth
      placeholder={placeholder}
      defaultValue={value}
      onChange={handleChange}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search sx={{ color: theme.colors.text.muted }} />
          </InputAdornment>
        ),
      }}
      sx={{
        ...sx,
        "& .MuiOutlinedInput-root": {
          backgroundColor: theme.colors.background.secondary,
          "& fieldset": {
            borderColor: theme.colors.border.secondary,
          },
          "&:hover fieldset": {
            borderColor: theme.colors.text.muted,
          },
          "&.Mui-focused fieldset": {
            borderColor: "#3b82f6",
          },
        },
      }}
    />
  )
})

export default OptimizedSearch
