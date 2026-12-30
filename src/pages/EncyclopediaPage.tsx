import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Faction } from '@/types/myth'
import { CHARACTERS, getCharacterById, LORE } from '@/data'
import { FACTION_META, RELATION_META, RUNE_STRIP } from '@/data/mockData'
import { cn } from '@/lib/utils'
import { AppShell } from '@/components/layout/AppShell'
import { CharacterNetworkGraph } from '@/components/encyclopedia/CharacterNetworkGraph'
import { CharacterDossierCard } from '@/components/encyclopedia/CharacterDossierCard'
import { YggdrasilDiagram } from '@/components/encyclopedia/YggdrasilDiagram'
import { ArtifactCodexGrid } from '@/components/encyclopedia/ArtifactCodexGrid'
import { LoreLexiconSection } from '@/components/encyclopedia/LoreLexiconSection'

export interface EncyclopediaPageProps {
  readonly className?: string
}

const FACTION_KEYS: readonly Faction[] = ['aesir', 'vanir', 'jotnar']

export function EncyclopediaPage({ className }: EncyclopediaPageProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeFaction, setActiveFaction] = useState<Faction | 'all'>(() => {
    const q = searchParams.get('faction')
    return q === 'aesir' || q === 'vanir' || q === 'jotnar' ? q : 'all'
  })
  const [selectedCharId, setSelectedCharId] = useState<string>(
    () => searchParams.get('character') || 'odin',
  )
  const [highlightedLoreId, setHighlightedLoreId] = useState<string | null>(
    () => searchParams.get('lore'),
  )

  useEffect(() => {
    const qChar = searchParams.get('character')
    const qLore = searchParams.get('lore')
    const qFaction = searchParams.get('faction')
    if (qFaction === 'aesir' || qFaction === 'vanir' || qFaction === 'jotnar') {
      setActiveFaction(qFaction)
    }
    if (qChar && getCharacterById(qChar)) {
      setSelectedCharId(qChar)
    }
    if (qLore) {
      setHighlightedLoreId(qLore)
      window.setTimeout(() => {
        document.getElementById(`lore-${qLore}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 80)
    }
  }, [searchParams])

  const selectedCharacter = getCharacterById(selectedCharId) ?? CHARACTERS[0]
  const realms = useMemo(() => LORE.filter((l) => l.category === 'realm'), [])
  const artifacts = useMemo(() => LORE.filter((l) => l.category === 'artifact'), [])
  const lexiconEntries = useMemo(
    () => LORE.filter((l) => l.category !== 'realm' && l.category !== 'artifact'),
    [],
  )

  const handleSelectChar = (id: string) => {
    setSelectedCharId(id)
    setSearchParams({ character: id }, { replace: true })
  }

  const handleSelectLore = (id: string) => {
    setHighlightedLoreId(id)
    setSearchParams({ lore: id }, { replace: true })
  }

  return (
    <AppShell>
      <main className={`mx-auto w-full max-w-[1440px] px-4 py-10 md:px-8 ${className ?? ''}`}>
        {/* Page masthead */}
        <header className="mb-8 text-center">
          <p
            className="mb-2 font-serif text-xs tracking-[0.45em] text-gold opacity-50 select-none"
            aria-hidden="true"
          >
            {RUNE_STRIP}
          </p>
          <h1 className="font-serif text-3xl font-bold tracking-[0.04em] text-ink md:text-4xl">
            諸神譜系與九界圖鑑
          </h1>
          <p className="mt-1 font-serif text-sm italic text-ink-muted">
            Gods, Kinship &amp; the Nine Realms of Yggdrasil
          </p>
          <p className="mt-2 font-sans text-sm text-ink-secondary">
            探索阿薩神族、華納神族與巨人族的血脈宿怨，以及世界樹支撐的九大國度與聖物
          </p>
        </header>

        {/* Faction filter bar + relationship legend */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-border-subtle py-4 font-sans">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFaction('all')}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                activeFaction === 'all'
                  ? 'border-gold bg-gold text-gold-fg'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:text-ink',
              )}
            >
              全部陣營
            </button>
            {FACTION_KEYS.map((fk) => {
              const fm = FACTION_META[fk]
              return (
                <button
                  key={fk}
                  type="button"
                  onClick={() => setActiveFaction(fk)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    activeFaction === fk
                      ? 'border-gold bg-gold text-gold-fg'
                      : 'border-border-subtle bg-surface text-ink-secondary hover:text-ink',
                  )}
                >
                  {fm.label} ({fm.labelEn})
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-ink-muted">
            {(Object.keys(RELATION_META) as (keyof typeof RELATION_META)[]).map((rk) => {
              const rm = RELATION_META[rk]
              return (
                <span key={rk} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block w-5 border-t-2"
                    style={{
                      borderColor: rm.color,
                      borderStyle: rm.dash ? 'dashed' : 'solid',
                    }}
                  />
                  {rm.label}
                </span>
              )
            })}
          </div>
        </div>

        {/* Upper split: Character Network Graph (65%) + Dossier Card (35%) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.75fr_1fr]">
          <CharacterNetworkGraph
            characters={CHARACTERS}
            selectedId={selectedCharacter.id}
            activeFaction={activeFaction}
            onSelect={handleSelectChar}
          />
          <CharacterDossierCard
            character={selectedCharacter}
            onSelectCharacter={handleSelectChar}
          />
        </div>

        {/* Middle split: Yggdrasil Nine Realms + Artifacts Codex */}
        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.25fr_1fr]">
          <YggdrasilDiagram
            realms={realms}
            highlightedLoreId={highlightedLoreId}
            onSelectLore={handleSelectLore}
          />
          <ArtifactCodexGrid
            artifacts={artifacts}
            highlightedLoreId={highlightedLoreId}
            onSelectLore={handleSelectLore}
          />
        </div>

        {/* Lower full-width Bilingual Lexicon (Concepts, Creatures, Mythic Figures, Sacred Sites) */}
        <LoreLexiconSection
          entries={lexiconEntries}
          highlightedLoreId={highlightedLoreId}
          onSelectLore={handleSelectLore}
        />
      </main>
    </AppShell>
  )
}
