// Defines theme context types and React context instance for application theme mode

import type { Theme } from '@mui/material/styles'
import { createContext } from 'react'

export type ThemeMode = 'light' | 'dark'

export interface ThemeContextType {
  mode: ThemeMode
  toggleThemeMode: () => void
  setThemeMode: (mode: ThemeMode) => void
  theme: Theme
}

// React Context for theme mode
export const ThemeContext = createContext<ThemeContextType | null>(null)
