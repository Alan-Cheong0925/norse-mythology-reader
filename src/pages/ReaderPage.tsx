import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BookMarked, ScrollText } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { getChapterById, getCharacterById, getEraOfChapter, segmentChapterParagraphs, TOTAL_CHAPTERS } from '@/data'
import { AppShell } from '@/components/layout/AppShell'
import { ChapterSidebar } from '@/components/layout/ChapterSidebar'
import { ChapterMasthead } from '@/components/reader/ChapterMasthead'
import { RichMythText } from '@/components/reader/RichMythText'
import { SpoilerForeshadowCard } from '@/components/reader/SpoilerForeshadowCard'
import { ChapterFooterNav } from '@/components/reader/ChapterFooterNav'

export interface ReaderPageProps {
  readonly className?: string
}

export function ReaderPage({ className }: ReaderPageProps) {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const { setLast, isRead, toggleRead, isBookmarked, speech, annotationMode, setAnnotationMode, stepFont, canDecrease, canIncrease } = useApp()
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const numericId = Math.min(TOTAL_CHAPTERS, Math.max(1, Number(chapterId) || 1))
  const chapter = getChapterById(numericId) ?? getChapterById(1)!
  const era = getEraOfChapter(chapter)
  const prevChapter = chapter.id > 1 ? getChapterById(chapter.id - 1) : undefined
  const nextChapter = chapter.id < TOTAL_CHAPTERS ? getChapterById(chapter.id + 1) : undefined

  // Bilingual annotation is computed at render time; the source text stays pure Chinese (TTS reads it as-is).
  const annotatedParagraphs = useMemo(
    () => segmentChapterParagraphs(chapter.paragraphs, annotationMode),
    [chapter.paragraphs, annotationMode],
  )

  useEffect(() => {
    setLast(chapter.id)
    speech.stop()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [chapter.id, setLast, speech.stop])

  return (
    <AppShell
      currentChapterId={chapter.id}
      onMobileSidebarOpen={() => setMobileSidebarOpen(true)}
      onPrevChapter={prevChapter ? () => navigate(`/read/${prevChapter.id}`) : undefined}
      onNextChapter={nextChapter ? () => navigate(`/read/${nextChapter.id}`) : undefined}
    >
      <ChapterSidebar
        currentChapterId={chapter.id}
        mobileOpen={mobileSidebarOpen}
        onMobileOpenChange={setMobileSidebarOpen}
      />

      <main className={`flex-1 px-5 py-12 md:px-10 md:py-16 ${className ?? ''}`}>
        <article className="mx-auto max-w-[720px]">
          <ChapterMasthead
            chapter={chapter}
            era={era}
            isRead={isRead(chapter.id)}
            isBookmarked={isBookmarked(chapter.id)}
            annotationMode={annotationMode}
            onAnnotationModeChange={setAnnotationMode}
            canDecrease={canDecrease}
            canIncrease={canIncrease}
            onStepFont={stepFont}
          />

          {/* Upcoming chapter notice for Phase 3 chapters */}
          {chapter.status === 'upcoming' && (
            <div className="mb-8 rounded-xl border border-border-subtle bg-surface p-5 font-sans">
              <div className="flex items-start gap-3">
                <ScrollText className="mt-0.5 size-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-medium text-gold-strong">
                    篇章整理中（將於階段三補完完整全文）
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    目前可先瀏覽本章導語、關鍵事件與末日伏筆，或點擊下方角色連結檢視圖鑑檔案。第一紀元（第 1–6 章）已收錄完整長篇故事。
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Literary narrative paragraphs with inline lore tooltips */}
          <div className="reading-body text-ink">
            {annotatedParagraphs.map((segments, idx) => (
              <RichMythText key={idx} segments={segments} />
            ))}
          </div>

          {/* Featured characters quick pills */}
          {chapter.featuredCharacters.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-6 font-sans text-xs">
              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                <BookMarked className="size-3.5" />
                本章主要角色：
              </span>
              {chapter.featuredCharacters.map((cid) => {
                const c = getCharacterById(cid)
                if (!c) return null
                return (
                  <Link
                    key={cid}
                    to={`/encyclopedia?character=${c.id}`}
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-ink-secondary transition-colors hover:border-gold/60 hover:text-gold-strong"
                  >
                    {c.name}
                  </Link>
                )
              })}
            </div>
          )}

          <SpoilerForeshadowCard chapter={chapter} />

          <ChapterFooterNav
            prevChapter={prevChapter}
            nextChapter={nextChapter}
            isRead={isRead(chapter.id)}
            onToggleRead={() => toggleRead(chapter.id)}
          />
        </article>
      </main>
    </AppShell>
  )
}
