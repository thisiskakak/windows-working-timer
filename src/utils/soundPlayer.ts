// Synthesizes alarm audio presets via Web Audio API and plays custom uploaded sound

import type { AlarmSoundPreset } from '../types/timer'

let currentAudioElement: HTMLAudioElement | null = null
let audioContext: AudioContext | null = null

// Initializes or resumes audio context safely for browser autoplay policies
const getAudioContext = (): AudioContext => {
  if (!audioContext) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    audioContext = new AudioCtx()
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
  return audioContext
}

// Plays melodic gentle chime with harmonic frequencies
const playGentleChime = (ctx: AudioContext, gainNode: GainNode): void => {
  const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator()
    const noteGain = ctx.createGain()
    const startTime = ctx.currentTime + idx * 0.18

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, startTime)

    noteGain.gain.setValueAtTime(0, startTime)
    noteGain.gain.linearRampToValueAtTime(0.6, startTime + 0.04)
    noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2)

    osc.connect(noteGain)
    noteGain.connect(gainNode)

    osc.start(startTime)
    osc.stop(startTime + 1.3)
  })
}

// Plays rhythmic digital beeps for standard alarm
const playDigitalAlarm = (ctx: AudioContext, gainNode: GainNode): void => {
  const beeps = [0, 0.2, 0.4, 0.8, 1.0, 1.2]
  beeps.forEach(offset => {
    const osc = ctx.createOscillator()
    const beepGain = ctx.createGain()
    const startTime = ctx.currentTime + offset

    osc.type = 'square'
    osc.frequency.setValueAtTime(880, startTime) // A5

    beepGain.gain.setValueAtTime(0.3, startTime)
    beepGain.gain.setValueAtTime(0, startTime + 0.1)

    osc.connect(beepGain)
    beepGain.connect(gainNode)

    osc.start(startTime)
    osc.stop(startTime + 0.12)
  })
}

// Plays dual-tone emergency warning siren
const playWarningSiren = (ctx: AudioContext, gainNode: GainNode): void => {
  const osc = ctx.createOscillator()
  const sirenGain = ctx.createGain()
  const startTime = ctx.currentTime

  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(600, startTime)
  osc.frequency.linearRampToValueAtTime(1000, startTime + 0.3)
  osc.frequency.linearRampToValueAtTime(600, startTime + 0.6)
  osc.frequency.linearRampToValueAtTime(1000, startTime + 0.9)
  osc.frequency.linearRampToValueAtTime(600, startTime + 1.2)

  sirenGain.gain.setValueAtTime(0.35, startTime)
  sirenGain.gain.exponentialRampToValueAtTime(0.01, startTime + 1.6)

  osc.connect(sirenGain)
  sirenGain.connect(gainNode)

  osc.start(startTime)
  osc.stop(startTime + 1.7)
}

// Main function to play selected alarm preset or uploaded custom audio
export const playAlarmSound = (
  preset: AlarmSoundPreset,
  volumePercent: number,
  customSoundBase64?: string
): void => {
  stopAlarmSound()

  const normalizedVolume = Math.max(0, Math.min(1, volumePercent / 100))

  // Play custom uploaded sound if selected and present
  if (preset === 'custom' && customSoundBase64) {
    try {
      const audio = new Audio(customSoundBase64)
      audio.volume = normalizedVolume
      currentAudioElement = audio
      audio.play().catch(() => {
        // Autoplay policy or corrupt file fallback
      })
      return
    } catch {
      // Fallback to synth chime
    }
  }

  // Play synthesized web audio preset
  try {
    const ctx = getAudioContext()
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(normalizedVolume, ctx.currentTime)
    masterGain.connect(ctx.destination)

    switch (preset) {
    case 'digital_alarm':
      playDigitalAlarm(ctx, masterGain)
      break
    case 'warning_siren':
      playWarningSiren(ctx, masterGain)
      break
    case 'gentle_chime':
    default:
      playGentleChime(ctx, masterGain)
      break
    }
  } catch {
    // Graceful error handling
  }
}

// Stops active audio playback if currently running
export const stopAlarmSound = (): void => {
  if (currentAudioElement) {
    currentAudioElement.pause()
    currentAudioElement.currentTime = 0
    currentAudioElement = null
  }
}
