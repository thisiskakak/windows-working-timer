// Displays modal dialog for downloading and executing Windows Task Scheduler and logon restriction scripts

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useState } from 'react'

import type { TimerConfig } from '../types/timer'
import {
  downloadScriptFile,
  generateDisableScript,
  generateSetupScript
} from '../utils/scriptGenerator'
import { CheckIcon, CloseIcon, DownloadIcon, PowerIcon, WindowsIcon } from './CommonIcons'

interface WindowsScriptModalProps {
  open: boolean
  config: TimerConfig
  onClose: () => void
}

export const WindowsScriptModal = ({
  open,
  config,
  onClose
}: WindowsScriptModalProps) => {
  const [copied, setCopied] = useState(false)

  const setupScript = generateSetupScript(config)
  const disableScript = generateDisableScript()

  // Downloads setup batch script
  const handleDownloadSetup = () => {
    downloadScriptFile('setup-windows-timer.bat', setupScript)
  }

  // Downloads disable batch script
  const handleDownloadDisable = () => {
    downloadScriptFile('disable-windows-timer.bat', disableScript)
  }

  // Copies setup script to clipboard
  const handleCopySetup = async () => {
    try {
      await navigator.clipboard.writeText(setupScript)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard fallback
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='md'
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            p: 1
          }
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction='row' sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack direction='row' spacing={1.5} sx={{ alignItems: 'center' }}>
            <WindowsIcon sx={{ color: 'primary.main', fontSize: 26 }} />
            <Typography variant='h6' sx={{ fontWeight: 700 }}>
              Windows Automation Integration (1-Click)
            </Typography>
          </Stack>
          <Button
            size='small'
            onClick={onClose}
            sx={{ minWidth: 36, p: 0.5, color: 'text.secondary' }}
          >
            <CloseIcon />
          </Button>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2.5}>
          <Alert severity='info' variant='outlined' sx={{ borderRadius: 2 }}>
            This script runs <strong>100% locally on your computer</strong> to register tasks in <strong>Windows Task Scheduler</strong> and enforce logon restrictions via <code>net user /time</code>.
          </Alert>

          {/* Configuration Recap */}
          <Box
            sx={(theme) => ({
              p: 2,
              borderRadius: 2,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.03)',
              border: '1px solid',
              borderColor: 'divider'
            })}
          >
            <Typography variant='subtitle2' sx={{ color: 'primary.light', fontWeight: 700, mb: 1 }}>
              Configuration to be Applied:
            </Typography>
            <Stack spacing={0.5}>
              <Typography variant='body2'>
                • <strong>Daily Off Schedule:</strong> At <strong>{config.shutdownTime}</strong> ({config.actionType.toUpperCase()})
              </Typography>
              <Typography variant='body2'>
                • <strong>Allowed Login Window:</strong> From <strong>{config.allowLoginTime}</strong> to <strong>{config.shutdownTime}</strong>
              </Typography>
              <Typography variant='body2'>
                • <strong>Boot & Restart Resilience:</strong> If the laptop is shut down before target time, Windows safely evaluates and executes the next scheduled cycle on next boot.
              </Typography>
            </Stack>
          </Box>

          {/* Step by step guide */}
          <Typography variant='subtitle2' sx={{ fontWeight: 700 }}>
            Simple 3-Step Setup:
          </Typography>

          <Stack spacing={1.5}>
            <Stack direction='row' spacing={1.5} sx={{ alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 12,
                  flexShrink: 0
                }}
              >
                1
              </Box>
              <Typography variant='body2'>
                Click the <strong>"Download Setup Script (.bat)"</strong> button below.
              </Typography>
            </Stack>

            <Stack direction='row' spacing={1.5} sx={{ alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 12,
                  flexShrink: 0
                }}
              >
                2
              </Box>
              <Typography variant='body2'>
                Right-click the downloaded <code>setup-windows-timer.bat</code> file and select <em>"Run as administrator"</em>.
              </Typography>
            </Stack>

            <Stack direction='row' spacing={1.5} sx={{ alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 12,
                  flexShrink: 0
                }}
              >
                3
              </Box>
              <Typography variant='body2'>
                Done! Windows Task Scheduler will run every day without needing this browser tab to stay open.
              </Typography>
            </Stack>
          </Stack>

          <Divider sx={{ borderColor: 'divider' }} />

          {/* Action Buttons */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'stretch', sm: 'center' }
            }}
          >
            <Button
              variant='contained'
              color='primary'
              size='large'
              startIcon={<DownloadIcon />}
              onClick={handleDownloadSetup}
              sx={{ fontWeight: 700 }}
            >
              Download Setup Script (.bat)
            </Button>

            <Button
              variant='outlined'
              color='secondary'
              startIcon={copied ? <CheckIcon /> : undefined}
              onClick={handleCopySetup}
            >
              {copied ? 'Copied to Clipboard!' : 'Copy Script Content'}
            </Button>

            <Button
              variant='outlined'
              color='error'
              startIcon={<PowerIcon />}
              onClick={handleDownloadDisable}
              size='small'
            >
              Download Disable Script (.bat)
            </Button>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color='inherit'>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}
