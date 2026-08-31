// Manages timer countdown calculation, cycle transitions, and notification thresholds

import { useCallback, useEffect, useRef, useState } from 'react'

import type { ActiveWarning, CountdownState, TimerConfig } from '../types/timer'

// Calculates target date object based on 'HH:mm' string and current date
const getNextTargetDate = (timeStr: string): Date => {
  const [hours, minutes] = timeStr.split(':').map(Number)
  const now = new Date()
  const target = new Date(now)

  target.setHours(hours, minutes, 0, 0)

  // If time has already passed today, set target to tomorrow
  if (now.getTime() >= target.getTime()) {
    target.setDate(target.getDate() + 1)
  }

  return target
}

// Requests browser notification permission helper
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    return false
  }
  if (Notification.permission === 'granted') {
    return true
  }
  if (Notification.permission !== 'denied') {
    const perm = await Notification.requestPermission()
    return perm === 'granted'
  }
  return false
}

interface UseTimerProps {
  config: TimerConfig
  onTriggerAlarm: () => void
}

export const useTimer = ({ config, onTriggerAlarm }: UseTimerProps) => {
  const [countdown, setCountdown] = useState<CountdownState>(() => {
    const target = getNextTargetDate(config.shutdownTime)
    const diffSec = Math.max(0, Math.floor((target.getTime() - Date.now()) / 1000))
    return {
      hours: Math.floor(diffSec / 3600),
      minutes: Math.floor((diffSec % 3600) / 60),
      seconds: diffSec % 60,
      totalRemainingSeconds: diffSec,
      isExpired: diffSec === 0,
      targetDateTime: target,
      percentRemaining: 100
    }
  })

  const [activeWarning, setActiveWarning] = useState<ActiveWarning | null>(null)

  // Tracks triggered notification thresholds in current cycle to prevent repeated alerts
  const triggeredNotifications = useRef<{ [key: number]: boolean }>({
    15: false,
    10: false,
    5: false
  })
  const prevTargetTimeRef = useRef<string>(config.shutdownTime)

  // Resets notification flags if the shutdown time changes
  useEffect(() => {
    if (prevTargetTimeRef.current !== config.shutdownTime) {
      triggeredNotifications.current = { 15: false, 10: false, 5: false }
      prevTargetTimeRef.current = config.shutdownTime
    }
  }, [config.shutdownTime])

  // Dispatches browser notification if permission is granted
  const sendSystemNotification = useCallback((minutesLeft: number) => {
    const actionLabel =
      config.actionType === 'shutdown'
        ? 'shut down'
        : config.actionType === 'hibernate'
          ? 'hibernate'
          : 'log out'

    const title = `⚠️ Warning: Mandatory ${actionLabel} in ${minutesLeft} minutes!`
    const body = `Laptop will automatically ${actionLabel} at ${config.shutdownTime}. Please save your work now.`

    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: `${import.meta.env.BASE_URL}app-icon.png`,
          requireInteraction: true
        })
      } catch {
        // Fallback silently if blocked
      }
    }

    setActiveWarning({
      minutesLeft,
      message: `${title} - ${body}`,
      timestamp: Date.now()
    })

    onTriggerAlarm()
  }, [config.actionType, config.shutdownTime, onTriggerAlarm])

  useEffect(() => {
    if (!config.isEnabled) {
      return
    }

    const interval = setInterval(() => {
      const target = getNextTargetDate(config.shutdownTime)
      const now = Date.now()
      const diffSec = Math.max(0, Math.floor((target.getTime() - now) / 1000))

      const hours = Math.floor(diffSec / 3600)
      const minutes = Math.floor((diffSec % 3600) / 60)
      const seconds = diffSec % 60

      // Reset triggers when crossing past 20 minutes remaining in a fresh cycle
      if (diffSec > 1000) {
        triggeredNotifications.current = { 15: false, 10: false, 5: false }
      }

      // Check 15-minute warning (900 seconds)
      if (config.notify15Min && diffSec <= 900 && diffSec > 600 && !triggeredNotifications.current[15]) {
        triggeredNotifications.current[15] = true
        sendSystemNotification(15)
      }

      // Check 10-minute warning (600 seconds)
      if (config.notify10Min && diffSec <= 600 && diffSec > 300 && !triggeredNotifications.current[10]) {
        triggeredNotifications.current[10] = true
        sendSystemNotification(10)
      }

      // Check 5-minute warning (300 seconds)
      if (config.notify5Min && diffSec <= 300 && diffSec > 0 && !triggeredNotifications.current[5]) {
        triggeredNotifications.current[5] = true
        sendSystemNotification(5)
      }

      // Calculate approximate percentage for a 24-hour cycle (86400 seconds)
      const percent = Math.min(100, Math.max(0, (diffSec / 86400) * 100))

      setCountdown({
        hours,
        minutes,
        seconds,
        totalRemainingSeconds: diffSec,
        isExpired: diffSec === 0,
        targetDateTime: target,
        percentRemaining: percent
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [config, sendSystemNotification])

  const dismissWarning = () => {
    setActiveWarning(null)
  }

  return {
    countdown,
    activeWarning,
    dismissWarning
  }
}
