import { Cloud, CloudOff, Loader2, LogIn, LogOut, UserRound } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export interface AccountMenuProps {
  readonly className?: string
}

const STATUS_LABEL = {
  guest: '訪客模式',
  'signing-in': '登入中…',
  syncing: '同步中…',
  synced: '已同步',
  error: '同步失敗',
} as const

export function AccountMenu({ className }: AccountMenuProps) {
  const { cloud } = useApp()
  const { configured, user, status, error, signIn, signOut } = cloud
  const busy = status === 'signing-in' || status === 'syncing'

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={user ? `帳號：${user.displayName}` : 'Google 登入同步進度'}
          className={cn(
            'flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-surface px-2 py-1.5 font-sans text-xs text-ink-secondary transition-colors hover:border-gold/50 hover:text-ink',
            className,
          )}
        >
          {user ? (
            user.photoURL ? (
              <img
                src={user.photoURL}
                alt=""
                referrerPolicy="no-referrer"
                className="size-5 rounded-full border border-border-subtle"
              />
            ) : (
              <UserRound className="size-4 text-gold" />
            )
          ) : (
            <LogIn className="size-4" />
          )}
          <span className="hidden 2xl:inline">{user ? user.displayName : '登入同步'}</span>
          {user && (
            <span
              className={cn(
                'size-1.5 rounded-full',
                status === 'synced' ? 'bg-faction-vanir' : status === 'error' ? 'bg-omen' : 'animate-pulse bg-gold',
              )}
            />
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-[min(20rem,calc(100vw-2rem))]">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="font-serif text-sm font-semibold text-ink">
              {user ? '雲端閱讀同步' : '訪客模式'}
            </p>
            <Badge tone={status === 'synced' ? 'vanir' : status === 'error' ? 'omen' : 'neutral'}>
              {STATUS_LABEL[status]}
            </Badge>
          </div>

          {user ? (
            <>
              <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-surface-alt p-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="size-9 rounded-full border border-border-subtle"
                  />
                ) : (
                  <UserRound className="size-9 rounded-full border border-border-subtle p-1.5 text-gold" />
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{user.displayName}</p>
                  <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
                </div>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-ink-secondary">
                {busy ? <Loader2 className="size-3.5 animate-spin text-gold" /> : <Cloud className="size-3.5 text-gold" />}
                已讀章節、書籤、最後進度與閱讀偏好會自動同步到你的 Google 帳號。
              </p>
              <Button variant="outline" size="sm" className="w-full" onClick={() => void signOut()}>
                <LogOut />
                登出
              </Button>
            </>
          ) : configured ? (
            <>
              <p className="text-xs leading-relaxed text-ink-secondary">
                使用 Google 帳號登入後，閱讀進度、書籤與偏好會跨裝置同步；本機既有進度會自動合併，不會遺失。
              </p>
              <Button className="w-full" onClick={() => void signIn()} disabled={busy}>
                {busy ? <Loader2 className="animate-spin" /> : <LogIn />}
                使用 Google 登入
              </Button>
            </>
          ) : (
            <>
              <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary">
                <CloudOff className="mt-0.5 size-4 shrink-0 text-ink-muted" />
                目前以訪客模式閱讀，進度與書籤保存在這部裝置的瀏覽器中。站長完成 Firebase 設定後，即可啟用 Google 登入雲端同步。
              </p>
            </>
          )}

          {error && (
            <p role="alert" className="rounded-md border border-omen/40 bg-omen/10 px-3 py-2 text-xs text-omen">
              {error}
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
