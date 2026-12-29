import { Link } from 'react-router-dom'
import { ArrowRight, Zap } from 'lucide-react'
import type { StoryChapter } from '@/types/myth'
import { getChapterById } from '@/data'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'

export interface SpoilerForeshadowCardProps {
  readonly chapter: StoryChapter
}

export function SpoilerForeshadowCard({ chapter }: SpoilerForeshadowCardProps) {
  if (chapter.keyEvents.length === 0 && chapter.foreshadowing.length === 0) return null

  return (
    <section className="mt-14">
      <Accordion type="single" collapsible>
        <AccordionItem value="spoiler">
          <AccordionTrigger>
            <span className="flex items-center gap-2.5">
              <Zap className="size-4 text-gold" />
              <span className="font-serif text-base font-semibold tracking-wide">
                本章關鍵事件與末日伏筆
              </span>
            </span>
            <Badge tone="neutral" className="ml-auto mr-2">
              防劇透折疊・點擊展開
            </Badge>
          </AccordionTrigger>

          <AccordionContent>
            <div className="space-y-5 border-t border-border-subtle pt-4 font-sans">
              {chapter.keyEvents.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-medium tracking-[0.12em] text-ink-muted">
                    關鍵事件脈絡
                  </h3>
                  <ul className="space-y-1.5 text-sm text-ink-secondary">
                    {chapter.keyEvents.map((ev, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {chapter.foreshadowing.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-medium tracking-[0.12em] text-omen">
                    宿命與諸神黃昏伏筆
                  </h3>
                  <div className="space-y-2.5">
                    {chapter.foreshadowing.map((f, i) => {
                      const target = f.targetChapterId ? getChapterById(f.targetChapterId) : undefined
                      return (
                        <div
                          key={i}
                          className="rounded-lg border-l-2 border-omen bg-surface-alt/70 px-4 py-3 text-sm text-ink"
                        >
                          <p className="leading-relaxed">{f.text}</p>
                          {target && (
                            <Link
                              to={`/read/${target.id}`}
                              className="mt-2 inline-flex items-center gap-1 text-xs text-gold-strong hover:underline"
                            >
                              <span>
                                連向第 {target.id} 章：{target.title}
                              </span>
                              <ArrowRight className="size-3" />
                            </Link>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}
