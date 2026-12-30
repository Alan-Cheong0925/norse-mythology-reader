import { Volume2 } from 'lucide-react'
import { canSpeak, speakEnglishTerm } from '@/lib/pronounce'
import { cn } from '@/lib/utils'

export interface PronounceButtonProps {
  /** Text actually sent to the speech engine (respelled for tricky Old Norse names). */
  readonly speakText: string
  /** Displayed name used for the accessible label. */
  readonly label: string
  readonly className?: string
}

export function PronounceButton({ speakText, label, className }: PronounceButtonProps) {
  if (!canSpeak()) return null
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        speakEnglishTerm(speakText)
      }}
      aria-label={`播放 ${label} 的英文發音`}
      title="播放英文發音"
      className={cn(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-alt text-gold transition-colors hover:border-gold hover:text-gold-strong',
        className,
      )}
    >
      <Volume2 className="size-3.5" />
    </button>
  )
}
