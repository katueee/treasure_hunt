import { useCallback, useRef } from 'react'

type SoundType = 'correct' | 'clear' | 'tap' | 'wrong'

const audioContextRef = { current: null as AudioContext | null }

function getAudioContext(): AudioContext {
  if (!audioContextRef.current) {
    audioContextRef.current = new AudioContext()
  }
  return audioContextRef.current
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.3) {
  try {
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, ctx.currentTime)
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch {
    // Audio not supported
  }
}

const sounds: Record<SoundType, () => void> = {
  correct: () => {
    playTone(523, 0.15, 'sine', 0.25)
    setTimeout(() => playTone(659, 0.15, 'sine', 0.25), 100)
    setTimeout(() => playTone(784, 0.25, 'sine', 0.25), 200)
  },
  clear: () => {
    const notes = [523, 659, 784, 1047]
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.3, 'sine', 0.2), i * 150)
    })
  },
  tap: () => {
    playTone(440, 0.08, 'sine', 0.15)
  },
  wrong: () => {
    playTone(300, 0.15, 'triangle', 0.1)
  },
}

export function useSound(enabled: boolean) {
  const enabledRef = useRef(enabled)
  enabledRef.current = enabled

  const play = useCallback((type: SoundType) => {
    if (!enabledRef.current) return
    sounds[type]()
  }, [])

  return { play }
}
