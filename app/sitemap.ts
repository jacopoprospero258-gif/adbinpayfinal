import type { MetadataRoute } from 'next'
import { LOCALES, PAGES, localePath, type PagePath } from '@/lib/i18n'
import { languageAlternates } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

const PRIORITY: Record<PagePath, number> = {
  '': 1,
  '/catalog': 0.9,
  '/virtual-cards': 0.9,
  '/guides': 0.7,
  '/about': 0.5,
  '/rules': 0.4,
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return LOCALES.flatMap((locale) =>
    PAGES.map((path) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified,
      changeFrequency: path === '/catalog' ? ('weekly' as const) : ('monthly' as const),
      priority: PRIORITY[path],
      alternates: { languages: languageAlternates(path) },
    })),
  )
}
