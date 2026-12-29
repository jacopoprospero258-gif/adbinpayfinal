import { CtaBand, FaqList, OrderButton, PageHero, PriceStrip, SectionHeading } from '@/components/site/blocks'
import { JsonLd } from '@/components/site/json-ld'
import { VirtualCard } from '@/components/site/virtual-card'
import { getDictionary } from '@/lib/dictionaries'
import { resolveLocale, type LangParams } from '@/lib/page-locale'
import { buildMetadata, faqSchema } from '@/lib/seo'
import { PRICING, formatEuro } from '@/lib/site'

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { virtualCardsPage: t } = getDictionary(locale)
  return buildMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: '/virtual-cards' })
}

const EXAMPLES = [100, 500, 1000, 2000].map((amount) => {
  const fee = (amount * PRICING.feePercent) / 100
  return { amount, fee, net: amount - fee }
})

export default async function VirtualCardsPage({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { virtualCardsPage: t, faq, countries, virtualCard } = getDictionary(locale)
  const eur = (value: number) => formatEuro(value, locale)

  return (
    <>
      <JsonLd data={faqSchema(faq.virtualCards)} />

      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
        <div className="flex flex-wrap gap-3 pt-2">
          <OrderButton locale={locale} label={t.orderLabel} />
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <SectionHeading id="includes" title={t.includesTitle} />
          <ul className="flex flex-col gap-3">
            {t.features.map((feature) => (
              <li key={feature} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-sm bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <VirtualCard
          ariaLabel={virtualCard.ariaLabel('VISA', countries.IT, 'EUR')}
          country={countries.IT}
          network="VISA"
          currency="EUR"
          last4="4412"
          className="max-w-md"
        />
      </section>

      <section aria-labelledby="limits" className="border-y bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6">
          <SectionHeading id="limits" title={t.limitsTitle} text={t.limitsText} />
          <PriceStrip locale={locale} />
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left font-mono text-sm">
              <caption className="sr-only">{t.tableCaption}</caption>
              <thead className="bg-muted text-xs uppercase tracking-widest text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">{t.colTopUp}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{t.colFee}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{t.colNet}</th>
                </tr>
              </thead>
              <tbody className="divide-y bg-background">
                {EXAMPLES.map((row) => (
                  <tr key={row.amount}>
                    <td className="px-5 py-3">{eur(row.amount)}</td>
                    <td className="px-5 py-3 text-muted-foreground">−{eur(row.fee)}</td>
                    <td className="px-5 py-3 font-semibold">{eur(row.net)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="card-faq" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-16 md:px-6">
        <SectionHeading id="card-faq" eyebrow="FAQ" title={t.faqTitle} />
        <FaqList faqs={faq.virtualCards} headingId="card-faq" />
      </section>

      <CtaBand locale={locale} {...t.cta} />
    </>
  )
}
