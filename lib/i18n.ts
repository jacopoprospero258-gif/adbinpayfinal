export const LOCALES = ['it', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'it'

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value)

export const HREFLANG: Record<Locale, string> = { it: 'it-IT', en: 'en' }
export const OG_LOCALE: Record<Locale, string> = { it: 'it_IT', en: 'en_US' }
export const INTL_LOCALE: Record<Locale, string> = { it: 'it-IT', en: 'en-IE' }

export const LOCALE_NAMES: Record<Locale, { short: string; name: string }> = {
  it: { short: 'IT', name: 'Italiano' },
  en: { short: 'EN', name: 'English' },
}

export const PAGES = ['', '/catalog', '/virtual-cards', '/guides', '/about', '/rules'] as const
export type PagePath = (typeof PAGES)[number]

export const localePath = (locale: Locale, path: string = '') => `/${locale}${path}`
