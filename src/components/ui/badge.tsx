import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-2 py-0.5 font-sans text-[11px] font-medium tracking-[0.08em]',
  {
    variants: {
      tone: {
        neutral: 'border-border-subtle bg-surface-alt text-ink-secondary',
        gold: 'border-gold/40 bg-gold/10 text-gold-strong',
        aesir: 'border-faction-aesir/50 bg-faction-aesir/10 text-faction-aesir',
        vanir: 'border-faction-vanir/50 bg-faction-vanir/10 text-faction-vanir',
        jotnar: 'border-faction-jotnar/50 bg-faction-jotnar/10 text-faction-jotnar',
        omen: 'border-omen/50 bg-omen/10 text-omen',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />
}
