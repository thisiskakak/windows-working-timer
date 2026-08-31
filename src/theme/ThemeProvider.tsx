// Provides ThemeProvider component to manage and synchronize theme state

import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import { type ReactNode, useEffect, useMemo, useState } from 'react'

import { darkTheme } from './darkTheme'
import { lightTheme } from './lightTheme'
import { ThemeContext, type ThemeMode } from './ThemeContext'

const THEME_STORAGE_KEY = 'app_theme_mode'

interface ThemeProviderProps {
  children: ReactNode
}

// Manages theme mode state and persists preferences in localStorage
export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
    } catch {
      // Storage access fallback
    }
    return 'dark'
  })

  // Synchronizes mode changes to localStorage and DOM root
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode)
      document.documentElement.style.colorScheme = mode
      document.documentElement.setAttribute('data-theme', mode)
    } catch {
      // Storage access fallback
    }
  }, [mode])

  // Toggles between dark and light themes
  const toggleThemeMode = () => {
    setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  // Sets theme mode explicitly
  const setThemeMode = (newMode: ThemeMode) => {
    setModeState(newMode)
  }

  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode])

  const contextValue = useMemo(
    () => ({
      mode,
      toggleThemeMode,
      setThemeMode,
      theme
    }),
    [mode, theme]
  )

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  )
}
