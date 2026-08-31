// Generates Windows batch and PowerShell scripts for Task Scheduler and logon restriction automation

import type { ActionType, TimerConfig } from '../types/timer'

const TASK_NAME = 'WindowsWorkingTimerAutoOff'

// Formats action type into native Windows shutdown command
const getWindowsActionCommand = (action: ActionType): string => {
  switch (action) {
  case 'hibernate':
    return 'shutdown.exe /h'
  case 'logout':
    return 'shutdown.exe /l'
  case 'shutdown':
  default:
    return 'shutdown.exe /s /f /t 60 /c "Windows Working Timer: Mandatory scheduled shutdown."'
  }
}

// Converts HH:mm time string into 24-hour Windows time format for net user
const formatLoginHours = (allowLogin: string, shutdownTime: string): string => {
  return `M-Su,${allowLogin}-${shutdownTime}`
}

// Generates the setup batch script for 1-click Windows activation
export const generateSetupScript = (config: TimerConfig): string => {
  const actionCmd = getWindowsActionCommand(config.actionType)
  const loginRestriction = formatLoginHours(config.allowLoginTime, config.shutdownTime)

  return `@echo off
:: ===================================================================
:: Windows Custom Timer - Automated Task & Logon Setup
:: Generated from Windows Working Timer React App
:: ===================================================================

:: Request administrative privileges
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Requesting Administrator privileges...
    powershell -Command "Start-Process '%~0' -Verb RunAs"
    exit /b
)

echo ===================================================
echo [1/3] Registering Task Scheduler (%TASK_NAME%)...
echo ===================================================
schtasks /create /f /tn "${TASK_NAME}" /tr "${actionCmd}" /sc daily /st ${config.shutdownTime} /ru "SYSTEM" /rl HIGHEST

if %errorlevel% equ 0 (
    echo [*] Scheduled task created successfully for daily execution at ${config.shutdownTime}.
) else (
    echo [!] Failed to create scheduled task.
)

echo.
echo ===================================================
echo [2/3] Setting Windows Account Logon Restriction...
echo ===================================================
net user %USERNAME% /time:${loginRestriction}

if %errorlevel% equ 0 (
    echo [*] Account '%USERNAME%' restricted to login between ${config.allowLoginTime} and ${config.shutdownTime} daily.
) else (
    echo [!] Note: Login time restriction applies to local user accounts.
)

echo.
echo ===================================================
echo [3/3] Configuration Summary
echo ===================================================
echo  - Action: ${config.actionType.toUpperCase()}
echo  - Off Time: ${config.shutdownTime}
echo  - Allowed Login: ${config.allowLoginTime}
echo.
echo Setup completed successfully! You may close this window.
pause
`
}

// Generates the removal batch script to permanently disable the timer in Windows
export const generateDisableScript = (): string => {
  return `@echo off
:: ===================================================================
:: Windows Custom Timer - Removal & Restore Script
:: ===================================================================

:: Request administrative privileges
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Requesting Administrator privileges...
    powershell -Command "Start-Process '%~0' -Verb RunAs"
    exit /b
)

echo ===================================================
echo [1/2] Removing Scheduled Task (${TASK_NAME})...
echo ===================================================
schtasks /delete /tn "${TASK_NAME}" /f >nul 2>&1

if %errorlevel% equ 0 (
    echo [*] Scheduled task removed.
) else (
    echo [*] Scheduled task was not found or already deleted.
)

echo.
echo ===================================================
echo [2/2] Restoring 24/7 Windows Logon Access...
echo ===================================================
net user %USERNAME% /time:all

if %errorlevel% equ 0 (
    echo [*] Logon time restriction removed (full 24/7 access restored).
) else (
    echo [!] Could not reset user login hours.
)

echo.
echo Timer permanently disabled and system restored.
pause
`
}

// Triggers browser download for generated batch file
export const downloadScriptFile = (filename: string, content: string): void => {
  const blob = new Blob([content], { type: 'application/bat' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
