import era1 from './stories/era1.json'
import era2 from './stories/era2.json'
import era3 from './stories/era3.json'
import era4 from './stories/era4.json'
import charactersJson from './characters.json'
import loreJson from './lore.json'
import timelineJson from './timeline.json'
import { ERA_META, FACTION_META } from './mockData'
import type {
  CausalLink,
  Character,
  LoreEntry,
  LoreTarget,
  StoryChapter,
  StoryEra,
  StoryEraFile,
} from '@/types/myth'

const eraFiles = [era1, era2, era3, era4] as unknown as readonly StoryEraFile[]

export const ERAS: readonly StoryEra[] = ERA_META.map((meta, index) => ({
  ...meta,
  index: index + 1,
  chapters: eraFiles.find((f) => f.id === meta.id)?.chapters ?? [],
}))

export const ALL_CHAPTERS: readonly StoryChapter[] = ERAS.flatMap((e) => e.chapters).sort((a, b) => a.id - b.id)
export const TOTAL_CHAPTERS = ALL_CHAPTERS.length

export const getChapterById = (id: number) => ALL_CHAPTERS.find((c) => c.id === id)
export const getEraOfChapter = (chapter: StoryChapter) => ERAS.find((e) => e.id === chapter.eraId)!

export const CHARACTERS = charactersJson as unknown as readonly Character[]
export const LORE = loreJson as unknown as readonly LoreEntry[]
export const CAUSAL_LINKS = timelineJson as unknown as readonly CausalLink[]

export const getCharacterById = (id: string) => CHARACTERS.find((c) => c.id === id)
export const getLoreById = (id: string) => LORE.find((l) => l.id === id)

const CATEGORY_LABEL = { realm: '九界', sacred_site: '九界聖地', artifact: '神器' } as const

function characterTarget(c: Character): LoreTarget {
  return {
    key: `character:${c.id}`,
    kind: 'character',
    id: c.id,
    name: c.name,
    nameEn: c.nameEn,
    badge: `${FACTION_META[c.faction].label}・${c.epithet.split('・')[0]}`,
    tone: FACTION_META[c.faction].tone,
    description: c.bio,
    chapters: c.chapters,
  }
}

function loreTarget(l: LoreEntry): LoreTarget {
  return {
    key: `lore:${l.id}`,
    kind: 'lore',
    id: l.id,
    name: l.name,
    nameEn: l.nameEn,
    badge: `${CATEGORY_LABEL[l.category]}・${l.originRealm}`,
    tone: 'gold',
    description: l.description,
    chapters: l.chapters,
  }
}

export const LORE_TARGETS: readonly LoreTarget[] = [...CHARACTERS.map(characterTarget), ...LORE.map(loreTarget)]

/** term → target lookup (name + aliases). */
const TERM_MAP = new Map<string, LoreTarget>()
CHARACTERS.forEach((c) => {
  const t = characterTarget(c)
  ;[c.name, ...c.aliases].forEach((term) => TERM_MAP.set(term, t))
})
LORE.forEach((l) => {
  const t = loreTarget(l)
  ;[l.name, ...l.aliases].forEach((term) => TERM_MAP.set(term, t))
})

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Compound proper nouns containing a deity/lore substring that should NOT be linked. */
const NON_LORE_EXCLUSIONS = ['弗雷基', '雷霆之家']
const TERMS_SORTED = [...NON_LORE_EXCLUSIONS, ...TERM_MAP.keys()].sort((a, b) => b.length - a.length)
const TERM_REGEX = new RegExp(`(${TERMS_SORTED.map(escapeRe).join('|')})`, 'g')

export interface TextSegment {
  readonly text: string
  readonly target?: LoreTarget
}

/** Splits text into plain / lore segments (longest term first, no nesting). */
export function segmentByLore(text: string): TextSegment[] {
  const out: TextSegment[] = []
  let last = 0
  for (const m of text.matchAll(TERM_REGEX)) {
    const idx = m.index ?? 0
    if (idx > last) out.push({ text: text.slice(last, idx) })
    out.push({ text: m[0], target: TERM_MAP.get(m[0]) })
    last = idx + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}
