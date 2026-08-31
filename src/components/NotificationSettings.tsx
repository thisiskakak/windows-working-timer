// Manages notification stage checkboxes, sound preset selection, custom sound upload, and test triggers

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Slider from '@mui/material/Slider'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useRef, useState } from 'react'

import { requestNotificationPermission } from '../hooks/useTimer'
import type { AlarmSoundPreset, TimerConfig } from '../types/timer'
import {
  AlarmIcon,
  CheckIcon,
  NotificationIcon,
  PlayIcon,
  StopIcon,
  UploadIcon,
  VolumeIcon
} from './CommonIcons'

interface NotificationSettingsProps {
  config: TimerConfig
  isPlayingTest: boolean
  onUpdateConfig: (updated: Partial<TimerConfig>) => void
  onToggleTestSound: () => void
  onCustomAudioUpload: (file: File) => Promise<boolean>
  onRemoveCustomAudio: () => void
}

export const NotificationSettings = ({
  config,
  isPlayingTest,
  onUpdateConfig,
  onToggleTestSound,
  onCustomAudioUpload,
  onRemoveCustomAudio
}: NotificationSettingsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [notifPermission, setNotifPermission] = useState<string>(() => {
    return typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  })

  // Requests notification permission from the user
  const handleRequestPermission = async () => {
    const granted = await requestNotificationPermission()
    setNotifPermission(granted ? 'granted' : 'denied')
  }

  // Handles file selection for custom audio
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      await onCustomAudioUpload(file)
    }
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack spacing={3}>
          {/* Header */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' }
            }}
          >
            <Stack spacing={0.5}>
              <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                <NotificationIcon sx={{ color: 'warning.main', fontSize: 24 }} />
                <Typography variant='h6' sx={{ fontWeight: 700 }}>
                  Notifications & Sound Alarm
                </Typography>
              </Stack>
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                Early warnings prior to mandatory shutdown time to save your work.
              </Typography>
            </Stack>

            {/* Notification Permission Status */}
            <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
              {notifPermission === 'granted' ? (
                <Chip
                  icon={<CheckIcon sx={{ fontSize: 16 }} />}
                  label='Desktop Notifications Enabled'
                  size='small'
                  color='success'
                  variant='outlined'
                  sx={{ fontWeight: 600 }}
                />
              ) : (
                <Button
                  size='small'
                  variant='outlined'
                  color='warning'
                  startIcon={<NotificationIcon />}
                  onClick={handleRequestPermission}
                >
                  Enable Desktop Notifications
                </Button>
              )}
            </Stack>
          </Stack>

          <Divider sx={{ borderColor: 'divider' }} />

          {/* Warning Stages Checkboxes */}
          <Stack spacing={1}>
            <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
              Pre-Shutdown Warning Stages:
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 3 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={config.notify15Min}
                    onChange={(e) => onUpdateConfig({ notify15Min: e.target.checked })}
                    color='primary'
                  />
                }
                label={<Typography variant='body2'>15 Minutes Before</Typography>}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={config.notify10Min}
                    onChange={(e) => onUpdateConfig({ notify10Min: e.target.checked })}
                    color='primary'
                  />
                }
                label={<Typography variant='body2'>10 Minutes Before</Typography>}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={config.notify5Min}
                    onChange={(e) => onUpdateConfig({ notify5Min: e.target.checked })}
                    color='primary'
                  />
                }
                label={<Typography variant='body2'>5 Minutes Before</Typography>}
              />
            </Stack>
          </Stack>

          <Divider sx={{ borderColor: 'divider' }} />

          {/* Sound Preset & Volume Controls */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 3
            }}
          >
            {/* Audio Preset Selection */}
            <Stack spacing={1.5}>
              <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                <AlarmIcon sx={{ color: 'primary.light', fontSize: 20 }} />
                <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                  Alarm Sound / Alert Tone
                </Typography>
              </Stack>

              <TextField
                select
                value={config.alarmPreset}
                onChange={(e) => onUpdateConfig({ alarmPreset: e.target.value as AlarmSoundPreset })}
                fullWidth
                size='small'
              >
                <MenuItem value='gentle_chime'>Gentle Harmonic Chime (Soft Melodic)</MenuItem>
                <MenuItem value='digital_alarm'>Digital Alarm Beeps (Classic Alarm)</MenuItem>
                <MenuItem value='warning_siren'>Warning Alert Siren (Urgent)</MenuItem>
                <MenuItem value='custom'>
                  {config.customSoundName ? `Custom: ${config.customSoundName}` : 'Custom Audio (Upload File)'}
                </MenuItem>
              </TextField>

              {/* Custom Audio Upload Button */}
              {config.alarmPreset === 'custom' && (
                <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                  <input
                    type='file'
                    accept='audio/*'
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />
                  <Button
                    variant='outlined'
                    size='small'
                    startIcon={<UploadIcon />}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {config.customSoundName ? 'Change Audio File' : 'Upload Audio File (MP3/WAV)'}
                  </Button>
                  {config.customSoundName && (
                    <Button
                      variant='text'
                      color='error'
                      size='small'
                      onClick={onRemoveCustomAudio}
                    >
                      Remove
                    </Button>
                  )}
                </Stack>
              )}
            </Stack>

            {/* Volume Slider & Test Button */}
            <Stack spacing={1.5}>
              <Stack direction='row' sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                  <VolumeIcon sx={{ color: 'primary.light', fontSize: 20 }} />
                  <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                    Alarm Volume ({config.alarmVolume}%)
                  </Typography>
                </Stack>

                <Button
                  size='small'
                  variant={isPlayingTest ? 'contained' : 'outlined'}
                  color={isPlayingTest ? 'error' : 'primary'}
                  startIcon={isPlayingTest ? <StopIcon /> : <PlayIcon />}
                  onClick={onToggleTestSound}
                >
                  {isPlayingTest ? 'Stop Sound' : 'Test Sound'}
                </Button>
              </Stack>

              <Slider
                value={config.alarmVolume}
                onChange={(_, val) => onUpdateConfig({ alarmVolume: val as number })}
                min={0}
                max={100}
                color='primary'
                valueLabelDisplay='auto'
              />
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}
