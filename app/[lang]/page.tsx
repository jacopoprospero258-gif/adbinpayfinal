import Link from 'next/link'
import { BinCatalog } from '@/components/site/bin-catalog'
import { CtaBand, FaqList, OrderButton, PriceStrip, SectionHeading } from '@/components/site/blocks'
import { JsonLd } from '@/components/site/json-ld'
import { VirtualCard } from '@/components/site/virtual-card'
import { getDictionary } from '@/lib/dictionaries'
import { localePath } from '@/lib/i18n'
import { resolveLocale, type LangParams } from '@/lib/page-locale'
import { buildMetadata, organizationSchema, productSummarySchema } from '@/lib/seo'

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { home } = getDictionary(locale)
  return buildMetadata({ locale, title: home.metaTitle, description: home.metaDescription, path: '' })
}

export default async function HomePage({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { home, common, countries, virtualCard, faq } = getDictionary(locale)

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={productSummarySchema(locale)} />

      <section className="border-b">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-6">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">{home.eyebrow}</p>
            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              {home.title}
            </h1>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{home.intro}</p>
            <div className="flex flex-wrap gap-3">
              <OrderButton locale={locale} />
              <Link
                href={localePath(locale, '/catalog')}
                className="inline-flex h-11 items-center rounded-lg border bg-card px-5 font-semibold transition-colors hover:bg-muted"
              >
                {home.catalogCta}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-10 pl-6 lg:pb-14">
            <VirtualCard
              ariaLabel={virtualCard.ariaLabel('Mastercard', countries.US, 'USD')}
              country={countries.US}
              network="Mastercard"
              currency="USD"
              last4="2048"
              tone="primary"
              className="absolute right-0 top-10 w-[88%] rotate-6"
            />
            <VirtualCard
              ariaLabel={virtualCard.ariaLabel('VISA', countries.IT, 'EUR')}
              country={countries.IT}
              network="VISA"
              currency="EUR"
              last4="7310"
              className="relative w-[88%] -rotate-3"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6">
        <SectionHeading id="pricing" {...home.pricing} />
        <PriceStrip locale={locale} />
      </section>

      <section aria-labelledby="catalog" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="catalog" eyebrow={home.catalog.eyebrow} title={home.catalog.title} />
          <Link
            href={localePath(locale, '/catalog')}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {home.catalog.link}
          </Link>
        </div>
        <BinCatalog locale={locale} limit={2} />
      </section>

      <section aria-labelledby="how-it-works" className="border-y bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6">
          <SectionHeading id="how-it-works" eyebrow={home.steps.eyebrow} title={home.steps.title} />
          <ol className="grid gap-6 md:grid-cols-3">
            {home.steps.items.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3">
                <span className="font-mono text-sm text-primary">
                  {common.step} {index + 1}
                </span>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="use-cases" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6">
        <SectionHeading id="use-cases" eyebrow={home.useCases.eyebrow} title={home.useCases.title} />
        <div className="grid gap-4 md:grid-cols-3">
          {home.useCases.items.map((useCase) => (
            <article key={useCase.title} className="flex flex-col gap-2 rounded-xl border bg-card p-6">
              <h3 className="text-lg font-bold">{useCase.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{useCase.text}</p>
            </article>
          ))}
        </div>
        <Link
          href={localePath(locale, '/guides')}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {home.useCases.link}
        </Link>
      </section>

      <section aria-labelledby="faq" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <SectionHeading id="faq" eyebrow="FAQ" title={home.faqTitle} />
        <FaqList faqs={faq.virtualCards.slice(0, 4)} headingId="faq" />
      </section>
<section className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col gap-4 rounded-2xl border p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {locale === "en" ? "Assets & Setup" : "Asset & Setup"}
            </p>
            <h2 className="mt-1 text-2xl font-bold">
              {locale === "en"
                ? "Business Managers, Profiles & Farm Setups"
                : "Business Manager, Profili e Strutture Farm"}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              {locale === "en"
                ? "Verified accounts, ready-to-use profiles, and multi-asset setups to pair with virtual cards."
                : "Account verificati, profili pronti all'uso e configurazioni multi-asset da affiancare alle carte virtuali."}
            </p>
          </div>
          <Link
            href={localePath(locale, "/business-manager")}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            {locale === "en" ? "Open Business Manager" : "Apri Business Manager"}
          </Link>
        </div>
      </section>
      <CtaBand locale={locale} {...home.cta} />
    </>
  )
}
