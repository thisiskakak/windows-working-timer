// Main dashboard page integrating the timer countdown, controls, notification settings, and Windows scripts

import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useCallback, useState } from 'react'

import { CountdownCard } from '../components/CountdownCard'
import { Header } from '../components/Header'
import { NotificationSettings } from '../components/NotificationSettings'
import { ScheduleControls } from '../components/ScheduleControls'
import { WindowsScriptModal } from '../components/WindowsScriptModal'
import { useAudioAlarm } from '../hooks/useAudioAlarm'
import { useTimer } from '../hooks/useTimer'
import type { TimerConfig } from '../types/timer'
import { loadTimerConfig, saveTimerConfig } from '../utils/storage'

const MainMenu = () => {
  const [config, setConfig] = useState<TimerConfig>(() => loadTimerConfig())
  const [isWindowsModalOpen, setIsWindowsModalOpen] = useState(false)

  // Updates configuration state and persists changes to local storage
  const handleUpdateConfig = useCallback((updated: Partial<TimerConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...updated }
      saveTimerConfig(next)
      return next
    })
  }, [])

  // Audio alarm hook
  const {
    isPlayingTest,
    triggerAlarm,
    toggleTestSound,
    handleCustomAudioUpload,
    handleRemoveCustomAudio
  } = useAudioAlarm({
    config,
    onUpdateConfig: handleUpdateConfig
  })

  // Timer countdown and warning triggers hook
  const { countdown, activeWarning, dismissWarning } = useTimer({
    config,
    onTriggerAlarm: triggerAlarm
  })

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        py: { xs: 2, sm: 4 },
        px: { xs: 1, sm: 2 }
      }}
    >
      <Container maxWidth='lg'>
        {/* Top Header Bar */}
        <Header isEnabled={config.isEnabled} />

        {/* Main Countdown and Warning Card */}
        <CountdownCard
          config={config}
          countdown={countdown}
          activeWarning={activeWarning}
          onDismissWarning={dismissWarning}
        />

        {/* Schedule Inputs and Action Controls */}
        <ScheduleControls
          config={config}
          onUpdateConfig={handleUpdateConfig}
          onOpenWindowsModal={() => setIsWindowsModalOpen(true)}
        />

        {/* Multi-stage Notification & Audio Alarm Settings */}
        <NotificationSettings
          config={config}
          isPlayingTest={isPlayingTest}
          onUpdateConfig={handleUpdateConfig}
          onToggleTestSound={toggleTestSound}
          onCustomAudioUpload={handleCustomAudioUpload}
          onRemoveCustomAudio={handleRemoveCustomAudio}
        />

        {/* Windows Automation Script Modal */}
        <WindowsScriptModal
          open={isWindowsModalOpen}
          config={config}
          onClose={() => setIsWindowsModalOpen(false)}
        />

        {/* Footer info banner */}
        <Box sx={{ py: 3, textAlign: 'center' }}>
          <Stack spacing={0.75} sx={{ alignItems: 'center' }}>
            <Typography variant='caption' sx={{ color: 'text.secondary' }}>
              🔒 100% Client-Side & Zero Server — All schedule configuration and audio data are stored locally in your browser.
            </Typography>
            <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant='caption' sx={{ color: 'text.disabled' }}>
                Windows Working Timer v1.0.0
              </Typography>
              <Typography variant='caption' sx={{ color: 'text.disabled' }}>
                •
              </Typography>
              <Typography
                component='a'
                href='https://github.com/thisiskakak/windows-working-timer'
                target='_blank'
                rel='noopener noreferrer'
                variant='caption'
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  '&:hover': { color: 'primary.main', textDecoration: 'underline' }
                }}
              >
                GitHub Repository
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default MainMenu