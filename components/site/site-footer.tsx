import Link from 'next/link'
import { Mail } from 'lucide-react'
import { getDictionary, getNavLinks } from '@/lib/dictionaries'
import { localePath, type Locale } from '@/lib/i18n'
import { SUPPORT_EMAIL } from '@/lib/site'
import { Logo } from './logo'

export function SiteFooter({ locale }: { locale: Locale }) {
  const { footer } = getDictionary(locale)

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-4">
          <Logo locale={locale} inverted />
          <p className="max-w-xs text-sm leading-relaxed text-ink-foreground/70">{footer.tagline}</p>
        </div>

        <nav aria-label={footer.quickLinks} className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">{footer.quickLinks}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {getNavLinks(locale).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">{footer.support}</h2>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent"
          >
            <Mail className="size-4" aria-hidden="true" />
            {SUPPORT_EMAIL}
          </a>
          <p className="text-sm leading-relaxed text-ink-foreground/70">{footer.responseTime}</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-foreground/60 md:px-6">
          © {new Date().getFullYear()} AdBinPay. {footer.legal}{' '}
          <Link href={localePath(locale, '/rules')} className="underline underline-offset-2">
            {footer.legalLink}
          </Link>
          .
        </p>
      </div>
    </footer>
  )
}
