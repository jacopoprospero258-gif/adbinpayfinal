import { CtaBand, PageHero, SectionHeading } from '@/components/site/blocks'
import { getDictionary } from '@/lib/dictionaries'
import { resolveLocale, type LangParams } from '@/lib/page-locale'
import { buildMetadata } from '@/lib/seo'
import { SUPPORT_EMAIL } from '@/lib/site'

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { aboutPage: t } = getDictionary(locale)
  return buildMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: '/about' })
}

export default async function AboutPage({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { aboutPage: t } = getDictionary(locale)

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <section aria-labelledby="values" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6">
        <SectionHeading id="values" title={t.valuesTitle} />
        <div className="grid gap-4 md:grid-cols-3">
          {t.values.map((value) => (
            <article key={value.title} className="flex flex-col gap-2 rounded-xl border bg-card p-6">
              <h3 className="text-lg font-bold">{value.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="contact" className="border-y bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-16 md:px-6">
          <SectionHeading id="contact" title={t.contactTitle} />
          <p className="leading-relaxed text-muted-foreground">
            {t.contactText}{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-primary underline underline-offset-4">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand locale={locale} {...t.cta} />
    </>
  )
}
