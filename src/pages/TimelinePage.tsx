import { useCallback, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { EraId } from '@/types/myth'
import { CAUSAL_LINKS, ERAS, getChapterById, getEraOfChapter } from '@/data'
import { useApp } from '@/context/AppContext'
import { AppShell } from '@/components/layout/AppShell'
import { TimelineHeader } from '@/components/timeline/TimelineHeader'
import { EraLane } from '@/components/timeline/EraLane'
import { CausalOverlaySvg } from '@/components/timeline/CausalOverlaySvg'
import { CausalInspectorPanel } from '@/components/timeline/CausalInspectorPanel'

export interface TimelinePageProps {
  readonly className?: string
}

export function TimelinePage({ className }: TimelinePageProps) {
  const navigate = useNavigate()
  const { isRead } = useApp()
  const [activeEra, setActiveEra] = useState<EraId | 'all'>('all')
  const [showCausalLinks, setShowCausalLinks] = useState(true)
  const [selectedChapterId, setSelectedChapterId] = useState<number>(12)

  const canvasRef = useRef<HTMLDivElement | null>(null)
  const nodeRefs = useRef<Map<number, HTMLButtonElement>>(new Map())

  const registerNodeRef = useCallback((id: number, el: HTMLButtonElement | null) => {
    if (el) {
      nodeRefs.current.set(id, el)
    } else {
      nodeRefs.current.delete(id)
    }
  }, [])

  const visibleEras = useMemo(
    () => (activeEra === 'all' ? ERAS : ERAS.filter((e) => e.id === activeEra)),
    [activeEra],
  )

  const outgoingCausalIds = useMemo(
    () => new Set(CAUSAL_LINKS.map((l) => l.fromChapter)),
    [],
  )

  const connectedIds = useMemo(() => {
    const s = new Set<number>()
    CAUSAL_LINKS.forEach((l) => {
      if (l.fromChapter === selectedChapterId) s.add(l.toChapter)
      if (l.toChapter === selectedChapterId) s.add(l.fromChapter)
    })
    return s
  }, [selectedChapterId])

  const selectedChapter = getChapterById(selectedChapterId) ?? getChapterById(1)!
  const selectedEra = getEraOfChapter(selectedChapter)
  const outgoingLinks = useMemo(
    () => CAUSAL_LINKS.filter((l) => l.fromChapter === selectedChapterId),
    [selectedChapterId],
  )
  const incomingLinks = useMemo(
    () => CAUSAL_LINKS.filter((l) => l.toChapter === selectedChapterId),
    [selectedChapterId],
  )

  return (
    <AppShell>
      <main className={`mx-auto w-full max-w-[1440px] px-4 py-10 md:px-8 ${className ?? ''}`}>
        <TimelineHeader
          activeEra={activeEra}
          onEraChange={setActiveEra}
          showCausalLinks={showCausalLinks}
          onToggleCausalLinks={setShowCausalLinks}
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div ref={canvasRef} className="relative space-y-6">
            {visibleEras.map((era) => (
              <EraLane
                key={era.id}
                era={era}
                selectedChapterId={selectedChapterId}
                connectedIds={connectedIds}
                hasActiveSelection={showCausalLinks && connectedIds.size > 0}
                outgoingCausalIds={outgoingCausalIds}
                isRead={isRead}
                onSelectChapter={setSelectedChapterId}
                onOpenChapter={(id) => navigate(`/read/${id}`)}
                registerNodeRef={registerNodeRef}
              />
            ))}

            <CausalOverlaySvg
              containerRef={canvasRef}
              nodeRefs={nodeRefs}
              links={CAUSAL_LINKS}
              selectedChapterId={selectedChapterId}
              visible={showCausalLinks}
              layoutKey={`${activeEra}-${visibleEras.length}`}
            />
          </div>

          <CausalInspectorPanel
            chapter={selectedChapter}
            era={selectedEra}
            outgoingLinks={outgoingLinks}
            incomingLinks={incomingLinks}
            onSelectChapter={setSelectedChapterId}
          />
        </div>
      </main>
    </AppShell>
  )
}
