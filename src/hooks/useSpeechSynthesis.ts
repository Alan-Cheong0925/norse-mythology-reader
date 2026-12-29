import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

export const SPEECH_RATES = [0.85, 1, 1.25, 1.5] as const
export type SpeechStatus = 'idle' | 'playing' | 'paused'

/** Web Speech API wrapper — reads paragraphs sequentially in zh-TW. */
export function useSpeechSynthesis() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [status, setStatus] = useState<SpeechStatus>('idle')
  const [rate, setRate] = useLocalStorage<number>('norse.speechRate', 1)
  const runId = useRef(0)
  const rateRef = useRef(rate)
  rateRef.current = rate

  const pickVoice = useCallback(() => {
    const voices = window.speechSynthesis.getVoices()
    return (
      voices.find((v) => v.lang === 'zh-TW') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh-tw')) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ??
      null
    )
  }, [])

  const stop = useCallback(() => {
    if (!supported) return
    runId.current += 1
    window.speechSynthesis.cancel()
    setStatus('idle')
  }, [supported])

  const play = useCallback(
    (paragraphs: readonly string[]) => {
      if (!supported || paragraphs.length === 0) return
      runId.current += 1
      const id = runId.current
      window.speechSynthesis.cancel()
      setStatus('playing')
      const speakAt = (i: number) => {
        if (id !== runId.current) return
        if (i >= paragraphs.length) {
          setStatus('idle')
          return
        }
        const u = new SpeechSynthesisUtterance(paragraphs[i])
        u.lang = 'zh-TW'
        const voice = pickVoice()
        if (voice) u.voice = voice
        u.rate = rateRef.current
        u.onend = () => speakAt(i + 1)
        u.onerror = () => {
          if (id === runId.current) setStatus('idle')
        }
        window.speechSynthesis.speak(u)
      }
      speakAt(0)
    },
    [supported, pickVoice],
  )

  const pause = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.pause()
    setStatus('paused')
  }, [supported])

  const resume = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.resume()
    setStatus('playing')
  }, [supported])

  const cycleRate = useCallback(() => {
    setRate((prev) => {
      const i = SPEECH_RATES.indexOf(prev as (typeof SPEECH_RATES)[number])
      return SPEECH_RATES[(i + 1) % SPEECH_RATES.length]
    })
  }, [setRate])

  useEffect(() => () => {
    if (supported) window.speechSynthesis.cancel()
  }, [supported])

  return { supported, status, rate, play, pause, resume, stop, cycleRate }
}
