// Controls schedule time inputs, action selector, master toggle, and trigger for Windows sync modal

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import type { ActionType, TimerConfig } from '../types/timer'
import { LockIcon, PowerIcon, WindowsIcon } from './CommonIcons'

interface ScheduleControlsProps {
  config: TimerConfig
  onUpdateConfig: (updated: Partial<TimerConfig>) => void
  onOpenWindowsModal: () => void
}

export const ScheduleControls = ({
  config,
  onUpdateConfig,
  onOpenWindowsModal
}: ScheduleControlsProps) => {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack spacing={3}>
          {/* Master Toggle Header */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' }
            }}
          >
            <Stack spacing={0.5}>
              <Typography variant='h6' sx={{ fontWeight: 700 }}>
                Daily Schedule Settings
              </Typography>
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                Configure mandatory nightly shutdown and daily allowed login window.
              </Typography>
            </Stack>

            <FormControlLabel
              control={
                <Switch
                  checked={config.isEnabled}
                  onChange={(e) => onUpdateConfig({ isEnabled: e.target.checked })}
                  color='primary'
                />
              }
              label={
                <Typography sx={{ fontWeight: 700, color: config.isEnabled ? 'primary.main' : 'text.secondary' }}>
                  {config.isEnabled ? 'Timer Active Daily' : 'Timer Disabled (OFF)'}
                </Typography>
              }
            />
          </Stack>

          <Divider sx={{ borderColor: 'divider' }} />

          {/* Schedule Inputs Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
              gap: 2.5
            }}
          >
            {/* Shutdown Time Picker */}
            <Stack spacing={1}>
              <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                <PowerIcon sx={{ color: 'error.light', fontSize: 20 }} />
                <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                  Mandatory Off Time (Night)
                </Typography>
              </Stack>
              <TextField
                type='time'
                value={config.shutdownTime}
                onChange={(e) => onUpdateConfig({ shutdownTime: e.target.value })}
                slotProps={{
                  htmlInput: {
                    step: 60
                  }
                }}
                disabled={!config.isEnabled}
                fullWidth
                size='small'
                helperText='e.g. 23:05 (Mandatory shutdown)'
              />
            </Stack>

            {/* Allowed Login Time Picker */}
            <Stack spacing={1}>
              <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                <LockIcon sx={{ color: 'secondary.light', fontSize: 20 }} />
                <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                  Allowed Login Time (Morning)
                </Typography>
              </Stack>
              <TextField
                type='time'
                value={config.allowLoginTime}
                onChange={(e) => onUpdateConfig({ allowLoginTime: e.target.value })}
                slotProps={{
                  htmlInput: {
                    step: 60
                  }
                }}
                disabled={!config.isEnabled}
                fullWidth
                size='small'
                helperText='e.g. 06:00 (Login unlocked)'
              />
            </Stack>

            {/* Action Type Dropdown */}
            <Stack spacing={1}>
              <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                <PowerIcon sx={{ color: 'primary.light', fontSize: 20 }} />
                <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                  Action at Off Time
                </Typography>
              </Stack>
              <TextField
                select
                value={config.actionType}
                onChange={(e) => onUpdateConfig({ actionType: e.target.value as ActionType })}
                disabled={!config.isEnabled}
                fullWidth
                size='small'
                helperText='Power action executed at target time'
              >
                <MenuItem value='shutdown'>Shutdown (Turn Off)</MenuItem>
                <MenuItem value='hibernate'>Hibernate (Power Save)</MenuItem>
                <MenuItem value='logout'>Logout (Sign Out)</MenuItem>
              </TextField>
            </Stack>
          </Box>

          {/* Sync to Windows CTA Bar */}
          <Box
            sx={(theme) => ({
              p: 2,
              borderRadius: 2.5,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(0, 229, 255, 0.05)' : 'rgba(2, 132, 199, 0.05)',
              border: '1px solid',
              borderColor: theme.palette.mode === 'dark' ? 'rgba(0, 229, 255, 0.2)' : 'rgba(2, 132, 199, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 2
            })}
          >
            <Stack spacing={0.3}>
              <Typography variant='subtitle2' sx={{ fontWeight: 700, color: 'primary.main' }}>
                Sync with Windows Task Scheduler & Account Logon Restriction
              </Typography>
              <Typography variant='caption' sx={{ color: 'text.secondary' }}>
                Apply schedule to Windows so your PC shuts down and locks automatically outside designated hours even when the browser is closed.
              </Typography>
            </Stack>

            <Button
              variant='contained'
              color='primary'
              startIcon={<WindowsIcon />}
              onClick={onOpenWindowsModal}
              sx={(theme) => ({
                boxShadow: theme.palette.mode === 'dark'
                  ? '0 4px 14px 0 rgba(0, 229, 255, 0.35)'
                  : '0 4px 14px 0 rgba(2, 132, 199, 0.25)',
                fontWeight: 700
              })}
            >
              Apply to Windows (1-Click)
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}
