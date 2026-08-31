// Displays top header with title, live current time, theme segmented toggle, and active status badge

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'

import { useThemeMode } from '../hooks/useThemeMode'
import { GithubIcon, MoonIcon, PowerIcon, SunIcon, WindowsIcon } from './CommonIcons'

interface HeaderProps {
  isEnabled: boolean
}

export const Header = ({ isEnabled }: HeaderProps) => {
  const { mode, setThemeMode } = useThemeMode()
  const [currentTime, setCurrentTime] = useState<string>(() => {
    return new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  })

  // Updates real-time digital clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <Box
      sx={{
        py: 2.5,
        px: 3,
        mb: 3,
        borderRadius: 3,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2
      }}
    >
      <Stack direction='row' spacing={1.5} sx={{ alignItems: 'center' }}>
        <Box
          sx={(theme) => ({
            width: 44,
            height: 44,
            borderRadius: 2.5,
            bgcolor: isEnabled
              ? theme.palette.mode === 'dark'
                ? 'rgba(0, 229, 255, 0.12)'
                : 'rgba(2, 132, 199, 0.12)'
              : theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(0, 0, 0, 0.04)',
            color: isEnabled ? 'primary.main' : 'text.secondary',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          })}
        >
          <WindowsIcon sx={{ fontSize: 26 }} />
        </Box>
        <Stack spacing={0.2}>
          <Typography variant='h6' sx={{ color: 'text.primary', fontWeight: 700 }}>
            Windows Working Timer
          </Typography>
          <Typography variant='caption' sx={{ color: 'text.secondary' }}>
            Automated Windows Shutdown & Login Restrictions (Zero-Server)
          </Typography>
        </Stack>
      </Stack>

      <Stack direction='row' spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Real-time digital clock */}
        <Box
          sx={(theme) => ({
            px: 2,
            py: 0.75,
            borderRadius: 2,
            bgcolor: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.04)',
            border: '1px solid',
            borderColor: 'divider'
          })}
        >
          <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', fontSize: 10 }}>
            CURRENT TIME
          </Typography>
          <Typography variant='body1' sx={{ fontWeight: 700, fontFamily: 'monospace', color: 'primary.main' }}>
            {currentTime}
          </Typography>
        </Box>

        {/* Theme Segmented Switch Pill */}
        <Box
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            p: '3px',
            borderRadius: 2.5,
            bgcolor: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.04)',
            border: '1px solid',
            borderColor: 'divider',
            gap: '3px'
          })}
        >
          <Button
            size='small'
            onClick={() => setThemeMode('light')}
            startIcon={<SunIcon sx={{ fontSize: 16 }} />}
            sx={(theme) => ({
              py: 0.5,
              px: 1.5,
              minWidth: 'auto',
              borderRadius: 2,
              fontSize: 12,
              fontWeight: 700,
              color: mode === 'light' ? '#FFFFFF' : 'text.secondary',
              bgcolor: mode === 'light' ? 'primary.main' : 'transparent',
              boxShadow: mode === 'light' ? '0 2px 8px rgba(2, 132, 199, 0.35)' : 'none',
              '&:hover': {
                bgcolor: mode === 'light' ? 'primary.main' : theme.palette.action.hover
              }
            })}
          >
            Light
          </Button>
          <Button
            size='small'
            onClick={() => setThemeMode('dark')}
            startIcon={<MoonIcon sx={{ fontSize: 16 }} />}
            sx={(theme) => ({
              py: 0.5,
              px: 1.5,
              minWidth: 'auto',
              borderRadius: 2,
              fontSize: 12,
              fontWeight: 700,
              color: mode === 'dark' ? '#0A0E17' : 'text.secondary',
              bgcolor: mode === 'dark' ? '#00E5FF' : 'transparent',
              boxShadow: mode === 'dark' ? '0 2px 8px rgba(0, 229, 255, 0.35)' : 'none',
              '&:hover': {
                bgcolor: mode === 'dark' ? '#00E5FF' : theme.palette.action.hover
              }
            })}
          >
            Dark
          </Button>
        </Box>

        {/* Master Timer Status Badge */}
        <Chip
          icon={<PowerIcon sx={{ fontSize: 18 }} />}
          label={isEnabled ? 'TIMER ACTIVE' : 'TIMER OFF'}
          color={isEnabled ? 'primary' : 'default'}
          variant={isEnabled ? 'filled' : 'outlined'}
          sx={{
            fontWeight: 700,
            letterSpacing: 0.5,
            px: 1,
            height: 36
          }}
        />

        {/* GitHub Repository Link Button */}
        <Tooltip title='View GitHub Repository' arrow>
          <IconButton
            component='a'
            href='https://github.com/thisiskakak/windows-working-timer'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub Repository'
            sx={(theme) => ({
              width: 36,
              height: 36,
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.secondary',
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.04)',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
                color: 'primary.main',
                borderColor: 'primary.main',
                transform: 'translateY(-1px)'
              }
            })}
          >
            <GithubIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  )
}


