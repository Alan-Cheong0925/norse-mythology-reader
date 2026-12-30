import type { TextSegment } from '@/data'
import { InlineLorePopover } from './InlineLorePopover'

export interface RichMythTextProps {
  readonly segments: readonly TextSegment[]
}

export function RichMythText({ segments }: RichMythTextProps) {
  return (
    <p>
      {segments.map((seg, idx) =>
        seg.target ? (
          <InlineLorePopover
            key={`${idx}-${seg.text}`}
            term={seg.text}
            target={seg.target}
            showEnglish={seg.showEnglish}
          />
        ) : (
          <span key={idx}>{seg.text}</span>
        ),
      )}
    </p>
  )
}
