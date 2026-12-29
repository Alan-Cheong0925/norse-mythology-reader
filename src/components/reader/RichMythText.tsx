import { useMemo } from 'react'
import { segmentByLore } from '@/data'
import { InlineLorePopover } from './InlineLorePopover'

export interface RichMythTextProps {
  readonly text: string
}

export function RichMythText({ text }: RichMythTextProps) {
  const segments = useMemo(() => segmentByLore(text), [text])

  return (
    <p>
      {segments.map((seg, idx) =>
        seg.target ? (
          <InlineLorePopover key={`${idx}-${seg.text}`} term={seg.text} target={seg.target} />
        ) : (
          <span key={idx}>{seg.text}</span>
        ),
      )}
    </p>
  )
}
