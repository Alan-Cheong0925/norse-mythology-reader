import { useNavigate } from 'react-router-dom'
import { BookOpen, Compass, Sparkles, Users } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { ALL_CHAPTERS, buildSearchValue, CHARACTERS, LORE } from '@/data'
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
        <DialogTitle className="sr-only">快速搜尋 Search</DialogTitle>
        <DialogDescription className="sr-only">以中文或英文搜尋章節、神明、九界與神器</DialogDescription>
        <Command>
          <CommandInput placeholder="搜尋章節、神明、九界、神器…  Search: Odin, Mjolnir, Valhalla" />
          <CommandList>
            <CommandEmpty>找不到相符的章節或詞條。No results.</CommandEmpty>

            <CommandGroup heading="神話章節 Chapters (24)">
              {ALL_CHAPTERS.map((ch) => (
                <CommandItem
                  key={ch.id}
                  value={buildSearchValue(String(ch.id), ch.title, ch.titleEn, ch.summary)}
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
                    <p className="truncate text-xs italic text-ink-muted">{ch.titleEn}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="核心角色 Characters">
              {CHARACTERS.map((c) => (
                <CommandItem
                  key={c.id}
                  value={buildSearchValue(c.name, c.nameEn, c.nameOld, c.epithet, c.epithetEn, c.aliases, c.searchAliases)}
                  onSelect={() => go(`/encyclopedia?character=${c.id}`)}
                >
                  <Users className="size-4 shrink-0 text-faction-vanir" />
                  <div className="min-w-0 flex-1">
                    <span className="font-serif">{c.name}</span>
                    <span className="ml-2 text-xs italic text-ink-muted">{c.nameEn}</span>
                    <p className="truncate text-xs text-ink-muted">{c.epithet}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="九界、神器與詞條 Realms, Artifacts & Lore">
              {LORE.map((l) => (
                <CommandItem
                  key={l.id}
                  value={buildSearchValue(l.name, l.nameEn, l.nameOld, l.originRealm, l.aliases, l.searchAliases)}
                  onSelect={() => go(`/encyclopedia?lore=${l.id}`)}
                >
                  {l.category === 'artifact' ? (
                    <Sparkles className="size-4 shrink-0 text-gold" />
                  ) : (
                    <Compass className="size-4 shrink-0 text-faction-jotnar" />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="font-serif">{l.name}</span>
                    <span className="ml-2 text-xs italic text-ink-muted">{l.nameEn}</span>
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
