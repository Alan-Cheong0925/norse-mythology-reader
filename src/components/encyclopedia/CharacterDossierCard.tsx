import { Link } from 'react-router-dom'
import type { Character } from '@/types/myth'
import { FACTION_META } from '@/data/mockData'
import { getCharacterById } from '@/data'
import { Badge } from '@/components/ui/badge'
import { PronounceButton } from '@/components/common/PronounceButton'

export interface CharacterDossierCardProps {
  readonly character: Character
  readonly onSelectCharacter: (id: string) => void
}

export function CharacterDossierCard({
  character,
  onSelectCharacter,
}: CharacterDossierCardProps) {
  const fMeta = FACTION_META[character.faction]

  return (
    <aside className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 font-sans">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge tone={fMeta.tone}>
              {fMeta.label} · {fMeta.labelEn}
            </Badge>
            <h2 className="mt-3 font-serif text-2xl font-bold text-ink">
              {character.name}{' '}
              <span className="font-serif text-base font-normal italic text-ink-secondary">
                ({character.nameEn})
              </span>
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              {character.nameOld !== character.nameEn && (
                <span>古諾爾斯語 {character.nameOld}</span>
              )}
              <span className="tabular-nums">{character.ipa}</span>
              <PronounceButton
                speakText={character.pronounceText || character.nameEn}
                label={character.nameEn}
              />
            </div>
            <p className="mt-2 text-xs text-gold">{character.epithet}</p>
            <p className="mt-0.5 font-serif text-[11px] italic text-ink-muted">
              {character.epithetEn}
            </p>
          </div>
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-alt font-serif text-lg text-gold">
            {character.rune}
          </div>
        </div>

        <div className="mt-5 border-t border-border-subtle pt-4">
          <p className="text-[11px] tracking-[0.1em] text-ink-muted">人物誌</p>
          <p className="mt-2 font-serif text-sm leading-[1.85] text-ink-secondary">
            {character.bio}
          </p>
        </div>

        {character.relationships.length > 0 && (
          <div className="mt-5 border-t border-border-subtle pt-4">
            <p className="mb-2.5 text-[11px] tracking-[0.1em] text-ink-muted">核心關係</p>
            <div className="flex flex-wrap gap-1.5">
              {character.relationships.map((rel) => {
                const target = getCharacterById(rel.targetId)
                if (!target) return null
                return (
                  <button
                    key={`${rel.targetId}-${rel.type}`}
                    type="button"
                    onClick={() => onSelectCharacter(target.id)}
                    className="rounded-md border border-border-subtle bg-surface-alt px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:border-gold/60 hover:text-gold-strong"
                  >
                    {target.name}（{rel.label}）
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {character.chapters.length > 0 && (
        <div className="mt-6 border-t border-border-subtle pt-4">
          <p className="mb-2.5 text-[11px] tracking-[0.1em] text-ink-muted">登場章節</p>
          <div className="flex flex-wrap gap-1.5">
            {character.chapters.map((chId) => (
              <Link
                key={chId}
                to={`/read/${chId}`}
                className="rounded-md border border-border-subtle bg-canvas px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:border-gold hover:text-gold-strong"
              >
                第 {chId} 章
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
