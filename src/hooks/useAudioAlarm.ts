// Manages alarm sound triggering, testing, and custom audio upload handling

import { useCallback, useState } from 'react'

import type { AlarmSoundPreset, TimerConfig } from '../types/timer'
import { playAlarmSound, stopAlarmSound } from '../utils/soundPlayer'

interface UseAudioAlarmProps {
  config: TimerConfig
  onUpdateConfig: (updated: Partial<TimerConfig>) => void
}

export const useAudioAlarm = ({ config, onUpdateConfig }: UseAudioAlarmProps) => {
  const [isPlayingTest, setIsPlayingTest] = useState(false)

  // Plays alarm sound according to current configuration
  const triggerAlarm = useCallback(() => {
    playAlarmSound(config.alarmPreset, config.alarmVolume, config.customSoundBase64)
  }, [config.alarmPreset, config.alarmVolume, config.customSoundBase64])

  // Toggles audio preview for testing
  const toggleTestSound = useCallback(() => {
    if (isPlayingTest) {
      stopAlarmSound()
      setIsPlayingTest(false)
    } else {
      setIsPlayingTest(true)
      playAlarmSound(config.alarmPreset, config.alarmVolume, config.customSoundBase64)
      // Auto reset test state after 3 seconds
      setTimeout(() => {
        setIsPlayingTest(false)
      }, 3000)
    }
  }, [config.alarmPreset, config.alarmVolume, config.customSoundBase64, isPlayingTest])

  // Handles custom sound file upload and base64 conversion
  const handleCustomAudioUpload = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!file.type.startsWith('audio/')) {
        resolve(false)
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        if (result) {
          onUpdateConfig({
            alarmPreset: 'custom',
            customSoundBase64: result,
            customSoundName: file.name
          })
          resolve(true)
        } else {
          resolve(false)
        }
      }
      reader.onerror = () => resolve(false)
      reader.readAsDataURL(file)
    })
  }

  // Removes uploaded custom sound and reverts to gentle chime
  const handleRemoveCustomAudio = () => {
    onUpdateConfig({
      alarmPreset: 'gentle_chime',
      customSoundBase64: undefined,
      customSoundName: undefined
    })
  }

  // Updates preset selection
  const handleSelectPreset = (preset: AlarmSoundPreset) => {
    onUpdateConfig({ alarmPreset: preset })
  }

  // Updates volume slider
  const handleVolumeChange = (volume: number) => {
    onUpdateConfig({ alarmVolume: volume })
  }

  return {
    isPlayingTest,
    triggerAlarm,
    toggleTestSound,
    handleCustomAudioUpload,
    handleRemoveCustomAudio,
    handleSelectPreset,
    handleVolumeChange
  }
}
