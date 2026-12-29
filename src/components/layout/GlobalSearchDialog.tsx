import { useNavigate } from 'react-router-dom'
import { BookOpen, Compass, Sparkles, Users } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { ALL_CHAPTERS, CHARACTERS, LORE } from '@/data'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'

export interface GlobalSearchDialogProps {
  readonly className?: string
}

export function GlobalSearchDialog({ className }: GlobalSearchDialogProps) {
  const { searchOpen, setSearchOpen } = useApp()
  const navigate = useNavigate()

  const go = (path: string) => {
    setSearchOpen(false)
    navigate(path)
  }

  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent hideClose className={`overflow-hidden p-0 ${className ?? ''}`}>
        <DialogTitle className="sr-only">快速搜尋</DialogTitle>
        <DialogDescription className="sr-only">搜尋章節、神明、九界與神器</DialogDescription>
        <Command>
          <CommandInput placeholder="搜尋 24 篇神話章節、神明、九界或神器…" />
          <CommandList>
            <CommandEmpty>找不到相符的章節或詞條。</CommandEmpty>

            <CommandGroup heading="神話章節 (24)">
              {ALL_CHAPTERS.map((ch) => (
                <CommandItem
                  key={ch.id}
                  value={`${ch.id} ${ch.title} ${ch.summary}`}
                  onSelect={() => go(`/read/${ch.id}`)}
                >
                  <BookOpen className="size-4 shrink-0 text-gold" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-ink-muted">
                        {String(ch.id).padStart(2, '0')}
                      </span>
                      <span className="truncate font-serif">{ch.title}</span>
                    </div>
                    <p className="truncate text-xs text-ink-muted">{ch.summary}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="核心角色">
              {CHARACTERS.map((c) => (
                <CommandItem
                  key={c.id}
                  value={`${c.name} ${c.nameEn} ${c.epithet} ${c.aliases.join(' ')}`}
                  onSelect={() => go(`/encyclopedia?character=${c.id}`)}
                >
                  <Users className="size-4 shrink-0 text-faction-vanir" />
                  <div className="min-w-0 flex-1">
                    <span className="font-serif">{c.name}</span>
                    <span className="ml-2 text-xs text-ink-muted">{c.nameEn}</span>
                    <p className="truncate text-xs text-ink-muted">{c.epithet}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="九界、聖地與神器">
              {LORE.map((l) => (
                <CommandItem
                  key={l.id}
                  value={`${l.name} ${l.nameEn} ${l.originRealm} ${l.aliases.join(' ')}`}
                  onSelect={() => go(`/encyclopedia?lore=${l.id}`)}
                >
                  {l.category === 'artifact' ? (
                    <Sparkles className="size-4 shrink-0 text-gold" />
                  ) : (
                    <Compass className="size-4 shrink-0 text-faction-jotnar" />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="font-serif">{l.name}</span>
                    <span className="ml-2 text-xs text-ink-muted">{l.originRealm}</span>
                    <p className="truncate text-xs text-ink-muted">{l.description}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
