// Displays top header with title, live current time, and active status badge

import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'

import { PowerIcon, WindowsIcon } from './CommonIcons'

interface HeaderProps {
  isEnabled: boolean
}

export const Header = ({ isEnabled }: HeaderProps) => {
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
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2.5,
            bgcolor: isEnabled ? 'rgba(0, 229, 255, 0.12)' : 'rgba(255, 255, 255, 0.05)',
            color: isEnabled ? 'primary.main' : 'text.secondary',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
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

      <Stack direction='row' spacing={2} sx={{ alignItems: 'center' }}>
        <Box
          sx={{
            px: 2,
            py: 0.75,
            borderRadius: 2,
            bgcolor: 'rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', fontSize: 10 }}>
            CURRENT TIME
          </Typography>
          <Typography variant='body1' sx={{ fontWeight: 700, fontFamily: 'monospace', color: 'primary.main' }}>
            {currentTime}
          </Typography>
        </Box>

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
      </Stack>
    </Box>
  )
}
