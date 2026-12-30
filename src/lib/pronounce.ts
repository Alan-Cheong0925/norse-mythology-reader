/** English pronunciation helper — speaks a proper noun using an en-US voice (Web Speech API). */
export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakEnglishTerm(text: string): void {
  if (!canSpeak()) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.85
  const voices = synth.getVoices()
  const voice =
    voices.find((v) => v.lang === 'en-US') ?? voices.find((v) => v.lang.toLowerCase().startsWith('en')) ?? null
  if (voice) utterance.voice = voice
  synth.speak(utterance)
}
