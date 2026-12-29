import { localePath, type Locale } from '@/lib/i18n'
import { en } from './en'
import { it, type Dictionary } from './it'

const DICTIONARIES: Record<Locale, Dictionary> = { it, en }

export const getDictionary = (locale: Locale): Dictionary => DICTIONARIES[locale]

export function getNavLinks(locale: Locale) {
  const { nav } = getDictionary(locale)
  return [
    { href: localePath(locale), label: nav.home },
    { href: localePath(locale, '/catalog'), label: nav.catalog },
    { href: localePath(locale, '/virtual-cards'), label: nav.virtualCards },
    { href: localePath(locale, '/guides'), label: nav.guides },
    { href: localePath(locale, '/about'), label: nav.about },
    { href: localePath(locale, '/rules'), label: nav.rules },
  ]
}

export type { Dictionary }
