// Displays countdown timer, circular progress, action type badge, and active warning banner

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import type { ActiveWarning, CountdownState, TimerConfig } from '../types/timer'
import { AlarmIcon, LockIcon, PowerIcon } from './CommonIcons'

interface CountdownCardProps {
  config: TimerConfig
  countdown: CountdownState
  activeWarning: ActiveWarning | null
  onDismissWarning: () => void
}

// Pads number with leading zero for digital clock presentation
const pad = (num: number): string => num.toString().padStart(2, '0')

export const CountdownCard = ({
  config,
  countdown,
  activeWarning,
  onDismissWarning
}: CountdownCardProps) => {
  const actionLabel =
    config.actionType === 'shutdown'
      ? 'Shutdown (Turn Off)'
      : config.actionType === 'hibernate'
        ? 'Hibernate'
        : 'Logout (Sign Out)'

  return (
    <Stack spacing={2} sx={{ mb: 3 }}>
      {/* Active threshold warning alert */}
      {activeWarning && (
        <Alert
          severity='warning'
          variant='filled'
          action={
            <Button color='inherit' size='small' onClick={onDismissWarning}>
              Dismiss
            </Button>
          }
          sx={{
            borderRadius: 2.5,
            fontWeight: 600,
            fontSize: 15,
            boxShadow: '0 4px 20px rgba(251, 191, 36, 0.4)'
          }}
        >
          {activeWarning.message}
        </Alert>
      )}

      {/* Main Countdown Card */}
      <Card
        sx={{
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid',
          borderColor: config.isEnabled
            ? countdown.totalRemainingSeconds <= 900
              ? 'error.main'
              : 'primary.main'
            : 'divider',
          transition: 'all 0.3s ease'
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              mb: 3
            }}
          >
            <Stack direction='row' spacing={1.5} sx={{ alignItems: 'center' }}>
              <AlarmIcon sx={{ color: config.isEnabled ? 'primary.main' : 'text.secondary', fontSize: 28 }} />
              <Typography variant='h6' sx={{ fontWeight: 700 }}>
                Mandatory Off Countdown
              </Typography>
            </Stack>

            <Stack direction='row' spacing={1} sx={{ flexWrap: 'wrap' }}>
              <Chip
                icon={<PowerIcon sx={{ fontSize: 16 }} />}
                label={actionLabel}
                size='small'
                color='primary'
                variant='outlined'
                sx={{ fontWeight: 600 }}
              />
              <Chip
                icon={<LockIcon sx={{ fontSize: 16 }} />}
                label={`Login Allowed: ${config.allowLoginTime} - ${config.shutdownTime}`}
                size='small'
                color='secondary'
                variant='outlined'
                sx={{ fontWeight: 600 }}
              />
            </Stack>
          </Stack>

          {/* Large Digital Countdown Display */}
          <Box
            sx={(theme) => ({
              py: { xs: 3, md: 4 },
              px: 2,
              borderRadius: 3,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.03)',
              border: '1px solid',
              borderColor: 'divider',
              textAlign: 'center',
              mb: 3
            })}
          >
            {config.isEnabled ? (
              <Stack
                direction='row'
                spacing={{ xs: 1, md: 2 }}
                sx={{
                  justifyContent: 'center',
                  alignItems: 'baseline'
                }}
              >
                <Stack sx={{ alignItems: 'center' }}>
                  <Typography
                    variant='h2'
                    sx={{
                      fontWeight: 800,
                      fontFamily: 'monospace',
                      color: countdown.totalRemainingSeconds <= 900 ? 'error.light' : 'primary.main',
                      letterSpacing: '-0.02em',
                      fontSize: { xs: '2.5rem', sm: '4rem', md: '4.5rem' }
                    }}
                  >
                    {pad(countdown.hours)}
                  </Typography>
                  <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    HOURS
                  </Typography>
                </Stack>

                <Typography
                  variant='h3'
                  sx={{
                    fontWeight: 700,
                    color: 'text.secondary',
                    fontSize: { xs: '2rem', sm: '3.5rem' }
                  }}
                >
                  :
                </Typography>

                <Stack sx={{ alignItems: 'center' }}>
                  <Typography
                    variant='h2'
                    sx={{
                      fontWeight: 800,
                      fontFamily: 'monospace',
                      color: countdown.totalRemainingSeconds <= 900 ? 'error.light' : 'primary.main',
                      letterSpacing: '-0.02em',
                      fontSize: { xs: '2.5rem', sm: '4rem', md: '4.5rem' }
                    }}
                  >
                    {pad(countdown.minutes)}
                  </Typography>
                  <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    MINUTES
                  </Typography>
                </Stack>

                <Typography
                  variant='h3'
                  sx={{
                    fontWeight: 700,
                    color: 'text.secondary',
                    fontSize: { xs: '2rem', sm: '3.5rem' }
                  }}
                >
                  :
                </Typography>

                <Stack sx={{ alignItems: 'center' }}>
                  <Typography
                    variant='h2'
                    sx={{
                      fontWeight: 800,
                      fontFamily: 'monospace',
                      color: countdown.totalRemainingSeconds <= 900 ? 'error.light' : 'primary.main',
                      letterSpacing: '-0.02em',
                      fontSize: { xs: '2.5rem', sm: '4rem', md: '4.5rem' }
                    }}
                  >
                    {pad(countdown.seconds)}
                  </Typography>
                  <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    SECONDS
                  </Typography>
                </Stack>
              </Stack>
            ) : (
              <Typography variant='h5' sx={{ color: 'text.secondary', py: 2 }}>
                Timer Disabled (OFF)
              </Typography>
            )}

            <Typography
              variant='body2'
              sx={{ color: 'text.secondary', mt: 2 }}
            >
              {config.isEnabled
                ? `Next execution: ${countdown.targetDateTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })} at ${config.shutdownTime}`
                : 'Turn on the timer to enable the daily schedule'}
            </Typography>
          </Box>

          {/* Progress Bar */}
          {config.isEnabled && (
            <Stack spacing={1}>
              <Stack direction='row' sx={{ justifyContent: 'space-between' }}>
                <Typography variant='caption' sx={{ color: 'text.secondary' }}>
                  Time remaining until {config.shutdownTime}
                </Typography>
                <Typography variant='caption' sx={{ color: 'primary.main', fontWeight: 700 }}>
                  {countdown.hours}h {countdown.minutes}m remaining
                </Typography>
              </Stack>
              <LinearProgress
                variant='determinate'
                value={Math.max(0, Math.min(100, 100 - countdown.percentRemaining))}
                sx={(theme) => ({
                  height: 8,
                  borderRadius: 4,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: countdown.totalRemainingSeconds <= 900 ? 'error.main' : 'primary.main',
                    borderRadius: 4
                  }
                })}
              />
            </Stack>
          )}
        </CardContent>
      </Card>
    </Stack>
  )
}
