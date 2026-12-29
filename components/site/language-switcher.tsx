'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LOCALES, LOCALE_NAMES, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const LOCALE_PREFIX = new RegExp(`^/(${LOCALES.join('|')})(?=/|$)`)

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`
  const rest = pathname.replace(LOCALE_PREFIX, '')

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-0.5 rounded-lg border bg-card p-0.5 font-mono text-xs font-semibold">
        {LOCALES.map((target) => {
          const active = target === locale
          return (
            <li key={target}>
              <Link
                href={`/${target}${rest}`}
                hrefLang={target}
                lang={target}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex h-7 items-center rounded-md px-2 transition-colors',
                  active ? 'bg-ink text-ink-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span aria-hidden="true">{LOCALE_NAMES[target].short}</span>
                <span className="sr-only">{LOCALE_NAMES[target].name}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
