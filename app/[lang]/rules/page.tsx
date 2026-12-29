import { PageHero } from '@/components/site/blocks'
import { getDictionary } from '@/lib/dictionaries'
import { resolveLocale, type LangParams } from '@/lib/page-locale'
import { buildMetadata } from '@/lib/seo'
import { SUPPORT_EMAIL } from '@/lib/site'

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { rulesPage: t } = getDictionary(locale)
  return buildMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: '/rules' })
}

export default async function RulesPage({ params }: LangParams) {
  const locale = await resolveLocale(params)
  const { rulesPage: t } = getDictionary(locale)

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="mx-auto flex max-w-3xl flex-col gap-12 px-4 py-16 md:px-6">
        {t.sections.map((section, index) => (
          <section key={section.title} className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              <span className="mr-2 font-mono text-base text-primary">§{index + 1}</span>
              {section.title}
            </h2>
            <ul className="flex flex-col gap-3">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-xl border bg-card p-5 leading-relaxed text-muted-foreground">
          {t.questions}{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-primary underline underline-offset-4">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </>
  )
}
