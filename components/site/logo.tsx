import Link from 'next/link'
import { getDictionary } from '@/lib/dictionaries'
import { localePath, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function Logo({
  locale,
  className,
  inverted = false,
}: {
  locale: Locale
  className?: string
  inverted?: boolean
}) {
  return (
    <Link
      href={localePath(locale)}
      className={cn('inline-flex items-center gap-2 font-sans text-lg font-extrabold tracking-tight', className)}
      aria-label={getDictionary(locale).common.homeLabel}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex h-7 w-10 items-end justify-start rounded-md p-1',
          inverted ? 'bg-ink-foreground' : 'bg-ink',
        )}
      >
        <span className="h-2.5 w-3.5 rounded-sm bg-accent" />
      </span>
      <span>
        AdBin<span className={inverted ? 'text-accent' : 'text-primary'}>Pay</span>
      </span>
    </Link>
  )
}
