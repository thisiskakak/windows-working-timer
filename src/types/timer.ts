// Defines data types and interfaces for timer configuration, actions, and audio alarms

export type ActionType = 'shutdown' | 'hibernate' | 'logout'

export type AlarmSoundPreset = 'gentle_chime' | 'digital_alarm' | 'warning_siren' | 'custom'

export interface TimerConfig {
  isEnabled: boolean
  shutdownTime: string
  allowLoginTime: string
  actionType: ActionType
  notify15Min: boolean
  notify10Min: boolean
  notify5Min: boolean
  alarmPreset: AlarmSoundPreset
  alarmVolume: number
  customSoundBase64?: string
  customSoundName?: string
}

export interface CountdownState {
  hours: number
  minutes: number
  seconds: number
  totalRemainingSeconds: number
  isExpired: boolean
  targetDateTime: Date
  percentRemaining: number
}

export interface ActiveWarning {
  minutesLeft: number
  message: string
  timestamp: number
}
