import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { getDictionary } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'
import { orderHref, type Faq } from '@/lib/site'
import { cn } from '@/lib/utils'

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-14 md:px-6 md:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
        {children}
      </div>
    </section>
  )
}

export function PriceStrip({ locale, className }: { locale: Locale; className?: string }) {
  const items = getDictionary(locale).priceStrip
  return (
    <dl
      className={cn(
        'grid overflow-hidden rounded-xl border bg-card sm:grid-cols-3 sm:divide-x',
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 border-b p-5 last:border-b-0 sm:border-b-0">
          <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {item.label}
          </dt>
          <dd className="text-2xl font-extrabold tracking-tight">{item.value}</dd>
          <dd className="text-sm text-muted-foreground">{item.note}</dd>
        </div>
      ))}
    </dl>
  )
}

export function OrderButton({
  locale,
  label,
  subject,
  variant = 'default',
  className,
}: {
  locale: Locale
  label?: string
  subject?: string
  variant?: 'default' | 'outline'
  className?: string
}) {
  const { common } = getDictionary(locale)
  return (
    <a
      href={orderHref(subject ?? common.defaultOrderSubject)}
      className={cn(buttonVariants({ variant, size: 'lg' }), 'h-11 gap-2 px-5 text-base', className)}
    >
      {label ?? common.buyBinCard}
      <ArrowRight className="size-4" aria-hidden="true" />
    </a>
  )
}

export function FaqList({ faqs, headingId }: { faqs: Faq[]; headingId?: string }) {
  return (
    <div className="divide-y rounded-xl border bg-card" aria-labelledby={headingId}>
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            <h3 className="text-base">{faq.question}</h3>
            <span
              aria-hidden="true"
              className="font-mono text-lg text-primary transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="pt-3 leading-relaxed text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function CtaBand({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  const { common } = getDictionary(locale)
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-10">
        <div className="flex max-w-xl flex-col gap-2">
          <h2 className="text-balance text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>
          <p className="leading-relaxed text-primary-foreground/80">{text}</p>
        </div>
        <a
          href={orderHref(common.defaultOrderSubject)}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-accent px-5 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          {common.orderNow}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  text,
}: {
  id?: string
  eyebrow?: string
  title: string
  text?: string
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      )}
      <h2 id={id} className="text-balance text-3xl font-extrabold tracking-tight">
        {title}
      </h2>
      {text && <p className="text-pretty leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  )
}
