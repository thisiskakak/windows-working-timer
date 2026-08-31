// Provides custom hook to access application theme mode and switcher functions

import { useContext } from 'react'

import { ThemeContext, type ThemeContextType } from '../theme/ThemeContext'

// Retrieves current theme mode and toggle handler from ThemeContext
export const useThemeMode = (): ThemeContextType => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeProvider')
  }
  return context
}
