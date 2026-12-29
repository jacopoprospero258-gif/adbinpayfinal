import { CtaBand, FaqList, PageHero, SectionHeading } from '@/components/site/blocks'
import { JsonLd } from '@/components/site/json-ld'
import { getDictionary } from '@/lib/dictionaries'
import { resolveLocale, type LangParams } from '@/lib/page-locale'
import { buildMetadata, faqSchema } from '@/lib/seo'

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { guidesPage: t } = getDictionary(locale)
  return buildMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: '/guides' })
}

export default async function GuidesPage({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { guidesPage: t, guides, faq } = getDictionary(locale)

  return (
    <>
      <JsonLd data={faqSchema(faq.guides)} />

      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
        <nav aria-label={t.tocLabel}>
          <ul className="flex flex-wrap gap-2 pt-2">
            {guides.map((guide) => (
              <li key={guide.id}>
                <a
                  href={`#${guide.id}`}
                  className="inline-flex rounded-full border bg-card px-4 py-2 text-sm font-medium hover:bg-muted"
                >
                  {guide.category}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 px-4 py-16 md:px-6">
        {guides.map((guide) => (
          <article key={guide.id} id={guide.id} className="flex scroll-mt-28 flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">{guide.category}</p>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight">{guide.title}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{guide.summary}</p>
            {guide.body.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </div>

      <section aria-labelledby="guides-faq" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <SectionHeading id="guides-faq" eyebrow="FAQ" title={t.faqTitle} />
        <FaqList faqs={faq.guides} headingId="guides-faq" />
      </section>

      <CtaBand locale={locale} {...t.cta} />
    </>
  )
}
