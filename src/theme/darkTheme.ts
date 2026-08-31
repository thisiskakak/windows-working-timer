// Configures the Material UI dark theme with glassmorphism and modern dark accents

import { createTheme } from '@mui/material/styles'

// Creates customized dark theme with cyan and indigo accents
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0A0E17',
      paper: '#111827'
    },
    primary: {
      main: '#00E5FF',
      light: '#6EFAFF',
      dark: '#00B4D8',
      contrastText: '#0A0E17'
    },
    secondary: {
      main: '#818CF8',
      light: '#A5B4FC',
      dark: '#4F46E5',
      contrastText: '#FFFFFF'
    },
    error: {
      main: '#F87171',
      light: '#FCA5A5',
      dark: '#DC2626'
    },
    warning: {
      main: '#FBBF24',
      light: '#FDE68A',
      dark: '#D97706'
    },
    success: {
      main: '#34D399',
      light: '#6EE7B7',
      dark: '#059669'
    },
    text: {
      primary: '#F3F4F6',
      secondary: '#9CA3AF'
    },
    divider: 'rgba(255, 255, 255, 0.08)'
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em'
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '-0.01em'
    },
    h6: {
      fontWeight: 600
    },
    subtitle1: {
      fontWeight: 500
    }
  },
  shape: {
    borderRadius: 12
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#111827',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 20px'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#111827',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)'
        }
      }
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          '&.Mui-checked': {
            color: '#00E5FF',
            '& + .MuiSwitch-track': {
              backgroundColor: '#00E5FF',
              opacity: 0.5
            }
          }
        }
      }
    }
  }
})
