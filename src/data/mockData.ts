import type { EraId, Faction, RelationType } from '@/types/myth'

export const BOOK = {
  title: '北歐神話史詩',
  subtitle: '從創世到諸神的黃昏',
  fullTitle: '北歐神話史詩：從創世到諸神的黃昏',
} as const

export const ERA_META: readonly { id: EraId; title: string; subtitle: string }[] = [
  { id: 'era1', title: '第一紀元', subtitle: '創世與神王崛起' },
  { id: 'era2', title: '第二紀元', subtitle: '神器誕生與黃金冒險' },
  { id: 'era3', title: '第三紀元', subtitle: '危機浮現與悲劇轉折' },
  { id: 'era4', title: '第四紀元', subtitle: '諸神的黃昏大結局' },
]

export const FACTION_META: Record<Faction, { label: string; labelEn: string; tone: 'aesir' | 'vanir' | 'jotnar'; color: string }> = {
  aesir: { label: '阿薩神族', labelEn: 'Aesir', tone: 'aesir', color: 'var(--faction-aesir)' },
  vanir: { label: '華納神族', labelEn: 'Vanir', tone: 'vanir', color: 'var(--faction-vanir)' },
  jotnar: { label: '巨人與魔物', labelEn: 'Jötnar', tone: 'jotnar', color: 'var(--faction-jotnar)' },
}

export const RELATION_META: Record<RelationType, { label: string; color: string; dash?: string }> = {
  blood: { label: '血緣', color: 'var(--accent-gold)' },
  spouse: { label: '夫妻', color: 'var(--faction-vanir)' },
  sworn: { label: '結拜', color: 'var(--faction-jotnar)', dash: '5 4' },
  rival: { label: '宿敵', color: 'var(--accent-omen)' },
}

export const TIER_LABEL = {
  upper: '上界・天穹枝椏',
  middle: '中界・塵世樹幹',
  lower: '下界・深淵根脈',
} as const

export const THEME_OPTIONS = [
  { id: 'night', label: '暗夜' },
  { id: 'parchment', label: '羊皮紙' },
  { id: 'day', label: '日間' },
] as const

export const NAV_TABS = [
  { to: '/read', label: '閱讀器', match: '/read' },
  { to: '/timeline', label: '故事時間線', match: '/timeline' },
  { to: '/encyclopedia', label: '人物與九界圖鑑', match: '/encyclopedia' },
] as const

export const RUNE_STRIP = 'ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᛟ'
