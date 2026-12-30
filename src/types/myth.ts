export type EraId = 'era1' | 'era2' | 'era3' | 'era4'
export type ThemeMode = 'night' | 'parchment' | 'day'
export type FontSizeOption = 16 | 18 | 20 | 22
export type AnnotationMode = 'first' | 'all' | 'none'
export type Faction = 'aesir' | 'vanir' | 'jotnar'
export type RelationType = 'blood' | 'spouse' | 'sworn' | 'rival'
export type LoreCategory = 'realm' | 'sacred_site' | 'artifact' | 'creature' | 'concept' | 'figure'
export type RealmTier = 'upper' | 'middle' | 'lower'

export interface Foreshadow {
  readonly text: string
  readonly targetChapterId?: number
}

export interface StoryChapter {
  readonly id: number
  readonly eraId: EraId
  readonly title: string
  readonly titleEn: string
  readonly englishReference: string
  readonly readingTimeMinutes: number
  readonly summary: string
  readonly status: 'complete' | 'upcoming'
  readonly isTurningPoint?: boolean
  readonly paragraphs: readonly string[]
  readonly keyEvents: readonly string[]
  readonly foreshadowing: readonly Foreshadow[]
  readonly featuredCharacters: readonly string[]
  readonly featuredLore: readonly string[]
}

export interface StoryEraFile {
  readonly id: EraId
  readonly chapters: readonly StoryChapter[]
}

export interface StoryEra {
  readonly id: EraId
  readonly index: number
  readonly title: string
  readonly subtitle: string
  readonly titleEn: string
  readonly subtitleEn: string
  readonly chapters: readonly StoryChapter[]
}

export interface CharacterRelationship {
  readonly targetId: string
  readonly type: RelationType
  readonly label: string
}

export interface Character {
  readonly id: string
  readonly name: string
  readonly nameEn: string
  readonly nameOld: string
  readonly ipa: string
  readonly pronounceText: string
  readonly faction: Faction
  readonly epithet: string
  readonly epithetEn: string
  readonly rune: string
  readonly bio: string
  readonly aliases: readonly string[]
  readonly searchAliases: readonly string[]
  readonly relationships: readonly CharacterRelationship[]
  readonly chapters: readonly number[]
  readonly x: number
  readonly y: number
}

export interface LoreEntry {
  readonly id: string
  readonly name: string
  readonly nameEn: string
  readonly nameOld: string
  readonly ipa: string
  readonly pronounceText: string
  readonly category: LoreCategory
  readonly tier?: RealmTier
  readonly originRealm: string
  readonly description: string
  readonly aliases: readonly string[]
  readonly searchAliases: readonly string[]
  readonly chapters: readonly number[]
}

export interface CausalLink {
  readonly id: string
  readonly fromChapter: number
  readonly toChapter: number
  readonly label: string
  readonly description: string
  readonly category: 'ragnarok' | 'artifact' | 'oath' | 'kin'
}

/** Unified target for inline lore pop-overs (character or lore entry). */
export interface LoreTarget {
  readonly key: string
  readonly kind: 'character' | 'lore'
  readonly id: string
  readonly name: string
  readonly nameEn: string
  readonly nameOld: string
  readonly ipa: string
  readonly pronounceText: string
  readonly badge: string
  readonly tone: 'aesir' | 'vanir' | 'jotnar' | 'gold'
  readonly description: string
  readonly chapters: readonly number[]
}

export interface ReadingState {
  readonly readChapters: readonly number[]
  readonly lastChapterId: number
}
