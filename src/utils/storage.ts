// Provides persistent local storage management for timer and sound configuration

import type { TimerConfig } from '../types/timer'

const STORAGE_KEY = 'windows_timer_config_v1'

export const DEFAULT_CONFIG: TimerConfig = {
  isEnabled: true,
  shutdownTime: '23:05',
  allowLoginTime: '06:00',
  actionType: 'shutdown',
  notify15Min: true,
  notify10Min: true,
  notify5Min: true,
  alarmPreset: 'gentle_chime',
  alarmVolume: 80
}

// Retrieves configuration from local storage or returns fallback defaults
export const loadTimerConfig = (): TimerConfig => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return DEFAULT_CONFIG
    }
    const parsed: Partial<TimerConfig> = JSON.parse(raw)
    return {
      ...DEFAULT_CONFIG,
      ...parsed
    }
  } catch {
    return DEFAULT_CONFIG
  }
}

// Saves the timer configuration to local storage securely
export const saveTimerConfig = (config: TimerConfig): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
  } catch {
    // Storage quota or parsing issues handled gracefully
  }
}
