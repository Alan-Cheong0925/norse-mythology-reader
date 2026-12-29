import { useMemo, useState } from 'react'
import type { Character, Faction, RelationType } from '@/types/myth'
import { FACTION_META, RELATION_META } from '@/data/mockData'
import { cn } from '@/lib/utils'

export interface CharacterNetworkGraphProps {
  readonly characters: readonly Character[]
  readonly selectedId: string
  readonly activeFaction: Faction | 'all'
  readonly onSelect: (id: string) => void
}

interface UniqueEdge {
  readonly key: string
  readonly from: Character
  readonly to: Character
  readonly type: RelationType
  readonly label: string
  readonly qx: number
  readonly qy: number
  readonly labelX: number
  readonly labelY: number
}

export function CharacterNetworkGraph({
  characters,
  selectedId,
  activeFaction,
  onSelect,
}: CharacterNetworkGraphProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const focusId = hoveredId ?? selectedId

  const charMap = useMemo(
    () => new Map(characters.map((c) => [c.id, c])),
    [characters],
  )

  // Deduplicate undirected pairs & compute gentle quadratic arcs so long edges curve around intermediate nodes
  const edges = useMemo<UniqueEdge[]>(() => {
    const seen = new Set<string>()
    const out: UniqueEdge[] = []
    let idx = 0
    for (const c of characters) {
      for (const rel of c.relationships) {
        const target = charMap.get(rel.targetId)
        if (!target) continue
        const pair = [c.id, target.id].sort().join('--')
        const key = `${pair}:${rel.type}`
        if (seen.has(key)) continue
        seen.add(key)

        const dx = target.x - c.x
        const dy = target.y - c.y
        const dist = Math.hypot(dx, dy) || 1
        // Gentle perpendicular curve offset for longer edges to prevent crossing intermediate node labels
        const curve = dist > 30 ? (idx % 2 === 0 ? 1 : -1) * Math.min(10, dist * 0.16) : 0
        const nx = -dy / dist
        const ny = dx / dist
        const qx = (c.x + target.x) / 2 + nx * curve
        const qy = (c.y + target.y) / 2 + ny * curve

        // Quadratic Bezier point at t = 0.5
        const labelX = 0.25 * c.x + 0.5 * qx + 0.25 * target.x
        const labelY = 0.25 * c.y + 0.5 * qy + 0.25 * target.y

        out.push({ key, from: c, to: target, type: rel.type, label: rel.label, qx, qy, labelX, labelY })
        idx += 1
      }
    }
    return out
  }, [characters, charMap])

  const connectedToFocus = useMemo(() => {
    const s = new Set<string>([focusId])
    edges.forEach((e) => {
      if (e.from.id === focusId) s.add(e.to.id)
      if (e.to.id === focusId) s.add(e.from.id)
    })
    return s
  }, [edges, focusId])

  return (
    <div className="rounded-xl border border-border-subtle bg-surface p-5">
      <div className="mb-3 flex items-center justify-between font-sans">
        <span className="flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-ink-secondary">
          <span className="text-gold">✦</span>
          諸神關係星圖
        </span>
        <span className="text-[11px] text-ink-muted">點擊節點檢視人物檔案</span>
      </div>

      {/* Responsive SVG + padded absolute node canvas */}
      <div className="relative h-[480px] w-full overflow-hidden rounded-lg border border-border-subtle bg-canvas/80 sm:h-[520px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {edges.map((e) => {
            const relMeta = RELATION_META[e.type]
            const involvesFocus = e.from.id === focusId || e.to.id === focusId
            const matchesFaction =
              activeFaction === 'all' ||
              e.from.faction === activeFaction ||
              e.to.faction === activeFaction
            const opacity = !matchesFaction ? 0.08 : involvesFocus ? 0.85 : 0.2
            return (
              <path
                key={e.key}
                d={`M ${e.from.x} ${e.from.y} Q ${e.qx} ${e.qy} ${e.to.x} ${e.to.y}`}
                fill="none"
                stroke={relMeta.color}
                strokeWidth={involvesFocus ? 0.52 : 0.26}
                strokeDasharray={relMeta.dash}
                strokeOpacity={opacity}
              />
            )
          })}
        </svg>

        {/* Edge relationship labels for the currently focused character (positioned along curved arc) */}
        {edges
          .filter((e) => e.from.id === focusId || e.to.id === focusId)
          .map((e) => (
            <span
              key={`lbl-${e.key}`}
              style={{ left: `${e.labelX}%`, top: `${e.labelY}%` }}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded border border-border-subtle bg-surface/95 px-1.5 py-0.5 font-sans text-[10px] leading-none text-ink-secondary"
            >
              {e.label}
            </span>
          ))}

        {/* Character medallion nodes */}
        {characters.map((c) => {
          const isSelected = c.id === selectedId
          const matchesFaction = activeFaction === 'all' || c.faction === activeFaction
          const isNeighbor = connectedToFocus.has(c.id)
          const dimmed = !matchesFaction || (!isNeighbor && !isSelected)
          const fMeta = FACTION_META[c.faction]

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c.id)}
              onMouseEnter={() => setHoveredId(c.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
              className={cn(
                'group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 transition-all duration-200',
                isSelected ? 'z-30 scale-110' : 'hover:z-30 hover:scale-105',
                dimmed && 'opacity-25',
              )}
            >
              <span
                style={{
                  borderColor: isSelected ? 'var(--accent-gold-strong)' : fMeta.color,
                }}
                className={cn(
                  'flex size-10 items-center justify-center rounded-full border bg-surface font-serif text-sm transition-shadow sm:size-11',
                  isSelected && 'bg-surface-alt ring-2 ring-gold/40',
                )}
              >
                <span style={{ color: fMeta.color }}>{c.rune}</span>
              </span>
              <span
                className={cn(
                  'whitespace-nowrap rounded bg-canvas/90 px-1.5 py-0.5 font-sans text-[11px] font-medium',
                  isSelected ? 'text-gold-strong' : 'text-ink',
                )}
              >
                {c.name}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
