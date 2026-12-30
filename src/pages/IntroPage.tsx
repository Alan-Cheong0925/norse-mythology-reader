import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Calendar, Compass, GitBranch, ScrollText, Sparkles } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { BOOK, ERAS, FACTION_META, getChapterById, RUNE_STRIP, TIER_LABEL } from '@/data/mockData_bridge'
import { LORE } from '@/data'
import { AppShell } from '@/components/layout/AppShell'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PronounceButton } from '@/components/common/PronounceButton'

export interface IntroPageProps {
  readonly className?: string
}

const WEEKDAYS = [
  {
    day: 'Tuesday',
    oldEnglish: 'Tīwesdæg',
    deity: '提爾 (Týr)',
    ipa: '/tɪər/',
    speak: 'Teer',
    note: '戰神與法律守護者，對應羅馬戰神馬爾斯（Mars）之日。',
  },
  {
    day: 'Wednesday',
    oldEnglish: 'Wōdnesdæg',
    deity: '奧丁 (Odin / Wōden)',
    ipa: '/ˈoʊdɪn/',
    speak: 'Oh-din',
    note: '眾神之父，古英語稱 Wōden，對應墨丘利（Mercury）之日。',
  },
  {
    day: 'Thursday',
    oldEnglish: 'Þūnresdæg',
    deity: '索爾 (Thor)',
    ipa: '/θɔːr/',
    speak: 'Thor',
    note: '雷神索爾之日，對應掌管雷電的朱庇特（Jupiter）。',
  },
  {
    day: 'Friday',
    oldEnglish: 'Frīgedæg',
    deity: '弗麗嘉 / 弗蕾雅 (Frigg / Freya)',
    ipa: '/frɪɡ/',
    speak: 'Frig',
    note: '天后弗麗嘉（亦與愛神弗蕾雅相關），對應維納斯（Venus）之日。',
  },
] as const

const KINDRED_CARDS = [
  {
    id: 'aesir' as const,
    summary: '以奧丁與索爾為首的主神族群，居於阿斯嘉，掌管秩序、智慧、雷電、誓約與戰爭。',
    examples: '奧丁 · 弗麗嘉 · 索爾 · 提爾 · 巴爾德 · 海姆達爾',
  },
  {
    id: 'vanir' as const,
    summary: '源自華納海姆的古老神族，主司豐饒、海洋、風調雨順與先知魔法，戰後與阿薩互換人質和平共處。',
    examples: '尼奧爾德 · 弗雷 · 弗蕾雅',
  },
  {
    id: 'jotnar' as const,
    summary: '居於約頓海姆與寒霜烈焰之境的巨人與太初生靈，既是諸神宿敵，亦常與諸神通婚，象徵原始混沌與力量。',
    examples: '尤彌爾 · 洛基 · 絲卡蒂 · 格爾達 · 芬里爾 · 耶夢加得',
  },
] as const

export function IntroPage({ className }: IntroPageProps) {
  const { readCount, total, percent, lastChapterId, isRead } = useApp()
  const hasProgress = readCount > 0 || lastChapterId > 1
  const resumeChapter = getChapterById(lastChapterId) ?? getChapterById(1)!

  const upperRealms = LORE.filter((l) => l.category === 'realm' && l.tier === 'upper')
  const middleRealms = LORE.filter((l) => l.category === 'realm' && l.tier === 'middle')
  const lowerRealms = LORE.filter((l) => l.category === 'realm' && l.tier === 'lower')

  return (
    <AppShell>
      <main className={`mx-auto w-full max-w-[1200px] px-5 py-12 md:px-10 md:py-16 ${className ?? ''}`}>
        {/* 1. Epic Hero Section */}
        <section className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface px-6 py-12 text-center md:px-12 md:py-16">
          <p
            aria-hidden="true"
            className="mb-4 font-serif text-xs tracking-[0.55em] text-gold opacity-50 select-none"
          >
            {RUNE_STRIP}
          </p>
          <Badge tone="gold" className="mb-4">
            序章導讀 · INTRODUCTION TO NORSE MYTHOLOGY
          </Badge>

          <h1 className="font-serif text-3xl font-bold tracking-[0.06em] text-ink md:text-5xl md:leading-[1.25]">
            {BOOK.fullTitle}
          </h1>
          <p className="mt-3 font-serif text-lg italic text-gold md:text-xl">
            {BOOK.titleEn}: {BOOK.subtitleEn}
          </p>

          <div className="mx-auto my-6 flex max-w-[240px] items-center gap-3">
            <span className="h-px flex-1 bg-border-subtle" />
            <span className="size-1.5 rotate-45 bg-gold/75" />
            <span className="h-px flex-1 bg-border-subtle" />
          </div>

          <p className="mx-auto max-w-2xl font-serif text-base leading-[1.9] text-ink-secondary md:text-[17px]">
            在冰與火交會的金倫加鴻溝裡，世界誕生於巨人的骸骨；在世界樹伸展的九大國度中，諸神明知終局必將來臨，仍以智慧、勇氣與犧牲譜寫壯麗史詩。本書依時間脈絡串聯四大紀元、共二十四篇完整敘事，附帶內文雙語百科、國際音標與發音。
          </p>

          {/* Smart primary CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-sans">
            {hasProgress ? (
              <>
                <Button asChild size="default" className="h-11 px-6 text-sm">
                  <Link to={`/read/${resumeChapter.id}`}>
                    <BookOpen className="size-4" />
                    <span>
                      繼續閱讀：第 {resumeChapter.id} 章《{resumeChapter.title}》
                    </span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="default" className="h-11">
                  <Link to="/read/1">從第一章重溫</Link>
                </Button>
              </>
            ) : (
              <Button asChild size="default" className="h-11 px-6 text-sm">
                <Link to="/read/1">
                  <BookOpen className="size-4" />
                  <span>從第一篇《起源的故事》開始</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            )}

            <Button asChild variant="ghost" size="default" className="h-11">
              <Link to="/timeline">
                <GitBranch className="size-4" />
                <span>探索因果時間線</span>
              </Link>
            </Button>
          </div>

          {/* Compact stats strip */}
          <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border-subtle pt-5 font-sans text-xs text-ink-muted">
            <span>24 篇完整長篇史詩</span>
            <span>4 大紀元時間脈絡</span>
            <span>89 筆雙語百科與 IPA 發音</span>
            <span className="text-gold">
              閱讀進度 {readCount} / {total}（{percent}%）
            </span>
          </div>
        </section>

        {/* 2. What is Norse Mythology? */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink">什麼是北歐神話？</h2>
              <p className="mt-1 font-serif text-sm italic text-ink-muted">
                What is Norse Mythology? — History, Sources &amp; Heroic Fatalism
              </p>
            </div>
            <span className="font-sans text-xs tracking-[0.14em] text-gold">HISTORICAL CONTEXT</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="rounded-xl border border-border-subtle bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-gold">
                <Compass className="size-4" />
                <span className="font-sans text-xs font-medium tracking-[0.1em]">歷史背景 · VIKING AGE</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">維京時代與口傳傳統</h3>
              <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-secondary">
                北歐神話盛行於約西元 8 至 11 世紀的斯堪的納維亞與冰島維京社會，屬於古日耳曼文化脈絡。當時沒有成文經典，而是由吟遊詩人（Skalds）在長屋爐火旁以古諾爾斯語口耳相傳，直到 13 世紀冰島基督教化之後，才由學者忠實記錄保存。
              </p>
            </article>

            <article className="rounded-xl border border-border-subtle bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-gold">
                <ScrollText className="size-4" />
                <span className="font-sans text-xs font-medium tracking-[0.1em]">兩大典籍 · THE TWO EDDAS</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">《詩體埃達》與《散文埃達》</h3>
              <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-secondary">
                今人所知的北歐神話主要來自兩部冰島中世紀權威文獻：其一為約 1270 年抄寫於《國王手稿》（<em>Codex Regius</em>）的<strong>《詩體埃達》</strong>（<em>Poetic Edda</em>），收錄《女先知的預言》等古老詩歌；其二為約 1220 年冰島詩人暨史家斯諾里・斯圖魯松撰寫的<strong>《散文埃達》</strong>（<em>Prose Edda</em>），系統梳理了從創世至諸神黃昏的完整故事。
              </p>
            </article>

            <article className="rounded-xl border border-border-subtle bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-omen">
                <Sparkles className="size-4" />
                <span className="font-sans text-xs font-medium tracking-[0.1em]">核心精神 · HEROIC FATALISM</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">宿命論與英雄悲劇</h3>
              <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-secondary">
                不同於永生不滅的希臘奧林匹斯諸神，北歐諸神同樣受制於命運（<em>Örlög</em>），必須依靠伊杜娜的金蘋果維持青春。他們早在太初便知「諸神的黃昏」（<em>Ragnarök</em>）終將降臨、自己必將戰死，卻仍選擇直面毀滅、誓死奮戰——這份明知敗亡仍不屈的勇氣，正是北歐史詩最動人的靈魂。
              </p>
            </article>
          </div>

          {/* Cultural Trivia: Days of the Week */}
          <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calendar className="size-4 text-gold" />
                <h3 className="font-serif text-base font-semibold text-ink">
                  文化冷知識：藏在現代英語星期裡的北歐諸神
                </h3>
              </div>
              <span className="font-serif text-xs italic text-ink-muted">
                Days of the Week Named After Norse Deities
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {WEEKDAYS.map((w) => (
                <div key={w.day} className="rounded-lg border border-border-subtle bg-canvas/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-bold text-gold-strong">{w.day}</span>
                    <PronounceButton speakText={w.speak} label={w.deity} />
                  </div>
                  <p className="mt-0.5 font-sans text-[11px] text-ink-muted">
                    古英語 <em>{w.oldEnglish}</em> · {w.ipa}
                  </p>
                  <p className="mt-1.5 font-serif text-xs font-semibold text-ink">{w.deity}</p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-ink-secondary">{w.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Core Worldview Overview: Three Kindreds + Nine Realms */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink">核心世界觀速覽</h2>
              <p className="mt-1 font-serif text-sm italic text-ink-muted">
                The Three Kindreds &amp; the Nine Realms of Yggdrasil
              </p>
            </div>
            <Link
              to="/encyclopedia"
              className="inline-flex items-center gap-1 font-sans text-xs text-gold-strong hover:underline"
            >
              <span>進入完整人物與九界圖鑑</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {KINDRED_CARDS.map((card) => {
              const meta = FACTION_META[card.id]
              return (
                <Link
                  key={card.id}
                  to={`/encyclopedia?faction=${card.id}`}
                  className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-gold/60 hover:bg-surface-alt/50"
                >
                  <div>
                    <Badge tone={meta.tone}>
                      {meta.label} · {meta.labelEn}
                    </Badge>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
                      {card.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3 font-sans text-xs">
                    <span className="truncate text-ink-muted">{card.examples}</span>
                    <ArrowRight className="size-3.5 shrink-0 text-gold transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Compact Yggdrasil Nine Realms overview */}
          <div className="mt-5 rounded-xl border border-border-subtle bg-surface p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">
                  世界樹（Yggdrasil）與九界結構
                </h3>
                <p className="font-sans text-xs text-ink-muted">
                  巨型梣樹貫穿宇宙上、中、下三層，連結九個截然不同的國度
                </p>
              </div>
              <Link
                to="/encyclopedia"
                className="inline-flex items-center gap-1 font-sans text-xs text-gold-strong hover:underline"
              >
                <span>查看世界樹圖譜</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { label: TIER_LABEL.upper, items: upperRealms },
                { label: TIER_LABEL.middle, items: middleRealms },
                { label: TIER_LABEL.lower, items: lowerRealms },
              ].map((tier) => (
                <div key={tier.label} className="rounded-lg border border-border-subtle bg-canvas/70 p-4">
                  <p className="mb-2.5 font-sans text-xs font-medium tracking-[0.08em] text-gold">
                    {tier.label}
                  </p>
                  <ul className="space-y-2">
                    {tier.items.map((r) => (
                      <li key={r.id}>
                        <Link
                          to={`/encyclopedia?lore=${r.id}`}
                          className="group flex items-baseline justify-between gap-2 text-xs"
                        >
                          <span className="font-serif font-medium text-ink group-hover:text-gold-strong">
                            {r.name}
                          </span>
                          <span className="font-serif italic text-ink-muted">{r.nameEn}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. The Four Eras Timeline Navigation */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink">本書四大紀元脈絡導覽</h2>
              <p className="mt-1 font-serif text-sm italic text-ink-muted">
                The Four Ages — 24 Chapters in Chronological Order
              </p>
            </div>
            <Link
              to="/timeline"
              className="inline-flex items-center gap-1 font-sans text-xs text-gold-strong hover:underline"
            >
              <span>檢視完整因果連線時間線</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ERAS.map((era) => {
              const first = era.chapters[0]
              const last = era.chapters[era.chapters.length - 1]
              const done = era.chapters.filter((c) => isRead(c.id)).length
              return (
                <Link
                  key={era.id}
                  to={`/read/${first?.id ?? 1}`}
                  className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 transition-colors hover:border-gold/60 hover:bg-surface-alt/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="gold">
                        第 {String(first?.id ?? 1).padStart(2, '0')}–{String(last?.id ?? 1).padStart(2, '0')} 章
                      </Badge>
                      <span className="font-sans text-xs text-ink-muted">
                        已讀 {done} / {era.chapters.length}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-bold text-ink group-hover:text-gold-strong">
                      {era.title}：{era.subtitle}
                    </h3>
                    <p className="mt-0.5 font-serif text-xs italic text-ink-muted">
                      {era.titleEn} · {era.subtitleEn}
                    </p>
                    <p className="mt-3 font-sans text-xs leading-relaxed text-ink-secondary">
                      {era.chapters
                        .slice(0, 4)
                        .map((c) => c.title)
                        .join(' · ')}
                      {era.chapters.length > 4 ? ` 等共 ${era.chapters.length} 篇` : ''}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 font-sans text-xs font-medium text-gold-strong">
                    <span>從第 {first?.id} 章《{first?.title}》開始</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      </main>
    </AppShell>
  )
}
