import { useLayoutEffect, useState, type RefObject } from 'react'
import type { CausalLink } from '@/types/myth'

export interface CausalOverlaySvgProps {
  readonly containerRef: RefObject<HTMLDivElement | null>
  readonly nodeRefs: RefObject<Map<number, HTMLButtonElement>>
  readonly links: readonly CausalLink[]
  readonly selectedChapterId: number
  readonly visible: boolean
  readonly layoutKey: string
}

interface MeasuredArc {
  readonly link: CausalLink
  readonly d: string
  readonly midX: number
  readonly midY: number
  readonly highlighted: boolean
}

/**
 * Renders causal foreshadowing Bezier curves ABOVE chapter cards (z-20, pointer-events-none),
 * dynamically measuring real card anchor points via ResizeObserver so arcs never misalign.
 */
export function CausalOverlaySvg({
  containerRef,
  nodeRefs,
  links,
  selectedChapterId,
  visible,
  layoutKey,
}: CausalOverlaySvgProps) {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [arcs, setArcs] = useState<MeasuredArc[]>([])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || !visible) {
      setArcs([])
      return
    }

    const compute = () => {
      const cRect = container.getBoundingClientRect()
      setSize({ width: cRect.width, height: cRect.height })
      const map = nodeRefs.current
      if (!map) return

      const next: MeasuredArc[] = []
      links.forEach((link, idx) => {
        const fromEl = map.get(link.fromChapter)
        const toEl = map.get(link.toChapter)
        if (!fromEl || !toEl) return

        const f = fromEl.getBoundingClientRect()
        const t = toEl.getBoundingClientRect()
        const x1 = f.left - cRect.left + f.width * 0.5
        const y1 = f.bottom - cRect.top - 4
        const x2 = t.left - cRect.left + t.width * 0.5
        const y2 = t.top - cRect.top + 4

        const dx = x2 - x1
        const dy = Math.max(40, Math.abs(y2 - y1))
        const sway = ((idx % 2 === 0 ? 1 : -1) * Math.min(90, 32 + dy * 0.08))
        const cx1 = x1 + dx * 0.25 + sway
        const cy1 = y1 + dy * 0.35
        const cx2 = x2 - dx * 0.25 + sway
        const cy2 = y2 - dy * 0.35

        // Cubic Bezier midpoint at t = 0.5
        const midX = 0.125 * x1 + 0.375 * cx1 + 0.375 * cx2 + 0.125 * x2
        const midY = 0.125 * y1 + 0.375 * cy1 + 0.375 * cy2 + 0.125 * y2

        const highlighted =
          link.fromChapter === selectedChapterId || link.toChapter === selectedChapterId

        next.push({
          link,
          d: `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`,
          midX,
          midY,
          highlighted,
        })
      })
      setArcs(next)
    }

    compute()
    const ro = new ResizeObserver(compute)
    ro.observe(container)
    window.addEventListener('resize', compute)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', compute)
    }
  }, [containerRef, nodeRefs, links, selectedChapterId, visible, layoutKey])

  if (!visible || size.width === 0 || arcs.length === 0) return null

  const hasHighlight = arcs.some((a) => a.highlighted)

  return (
    <svg
      width={size.width}
      height={size.height}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-visible"
    >
      <defs>
        <marker
          id="causal-arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--accent-omen)" />
        </marker>
        <marker
          id="causal-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--accent-gold)" opacity="0.55" />
        </marker>
      </defs>

      {arcs.map(({ link, d, midX, midY, highlighted }) => {
        const opacity = highlighted ? 0.95 : hasHighlight ? 0.16 : 0.45
        return (
          <g key={link.id}>
            <path
              d={d}
              fill="none"
              stroke={highlighted ? 'var(--accent-omen)' : 'var(--accent-gold)'}
              strokeWidth={highlighted ? 2.4 : 1.4}
              strokeOpacity={opacity}
              markerEnd={highlighted ? 'url(#causal-arrow-active)' : 'url(#causal-arrow-muted)'}
              className={highlighted ? 'causal-arc' : undefined}
            />
            {highlighted && (
              <g transform={`translate(${midX}, ${midY})`}>
                <rect
                  x={-68}
                  y={-12}
                  width={136}
                  height={24}
                  rx={12}
                  fill="var(--bg-surface)"
                  stroke="var(--accent-omen)"
                  strokeWidth={1}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="var(--font-sans)"
                >
                  {link.label}
                </text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
