import { BinCatalog } from '@/components/site/bin-catalog'
import { CtaBand, PageHero, PriceStrip, SectionHeading } from '@/components/site/blocks'
import { JsonLd } from '@/components/site/json-ld'
import { getDictionary } from '@/lib/dictionaries'
import { resolveLocale, type LangParams } from '@/lib/page-locale'
import { buildMetadata, catalogSchema, organizationSchema, productSummarySchema } from '@/lib/seo'

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { catalogPage: t } = getDictionary(locale)
  return buildMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: '/catalog' })
}

export default async function CatalogPage({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { catalogPage: t } = getDictionary(locale)

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={productSummarySchema(locale)} />
      <JsonLd data={catalogSchema(locale)} />

      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
        <PriceStrip locale={locale} className="mt-4" />
      </PageHero>

      <section aria-labelledby="available-bins" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6">
        <SectionHeading id="available-bins" title={t.availableTitle} text={t.availableText} />
        <BinCatalog locale={locale} />
      </section>

      <section aria-labelledby="how-to-choose" className="border-y bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
          <SectionHeading id="how-to-choose" title={t.chooseTitle} />
          <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">{t.itLabel}</strong>: {t.itText}
            </p>
            <p>
              <strong className="text-foreground">{t.usLabel}</strong>: {t.usText}
            </p>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} {...t.cta} />
    </>
  )
}
