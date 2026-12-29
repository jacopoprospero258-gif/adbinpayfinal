import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { getDictionary, getNavLinks } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'
import { orderHref } from '@/lib/site'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './language-switcher'
import { Logo } from './logo'

export function SiteHeader({ locale }: { locale: Locale }) {
  const { common } = getDictionary(locale)
  const links = getNavLinks(locale).slice(1)

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Logo locale={locale} />
        <nav aria-label={common.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={common.languageNav} />
          <a
            href={orderHref(common.defaultOrderSubject)}
            className={cn(buttonVariants({ size: 'sm' }), 'px-4')}
          >
            {common.buyCard}
          </a>
        </div>
      </div>
      <nav aria-label={common.mobileNav} className="border-t lg:hidden">
        <ul className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-4 py-2 text-sm font-medium text-muted-foreground">
          {links.map((link) => (
            <li key={link.href} className="shrink-0">
              <Link href={link.href} className="hover:text-foreground">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
