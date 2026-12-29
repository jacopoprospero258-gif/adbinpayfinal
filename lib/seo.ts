import type { Metadata } from 'next'
import { getDictionary } from '@/lib/dictionaries'
import { HREFLANG, LOCALES, OG_LOCALE, localePath, type Locale, type PagePath } from '@/lib/i18n'
import { BIN_CATALOG, PRICING, SITE_NAME, SITE_URL, SUPPORT_EMAIL, type Faq } from '@/lib/site'

type PageMetaInput = {
  locale: Locale
  title: string
  description: string
  path: PagePath
}

export function languageAlternates(path: PagePath) {
  const languages: Record<string, string> = {}
  for (const locale of LOCALES) {
    languages[HREFLANG[locale]] = `${SITE_URL}${localePath(locale, path)}`
  }
  languages['x-default'] = `${SITE_URL}${localePath('it', path)}`
  return languages
}

export function buildMetadata({ locale, title, description, path }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${localePath(locale, path)}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: SITE_NAME,
      url,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  email: SUPPORT_EMAIL,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: SUPPORT_EMAIL,
    availableLanguage: ['Italian', 'English'],
  },
}

function offerSchema(locale: Locale, path: string) {
  const { seo } = getDictionary(locale)
  return {
    '@type': 'Offer',
    url: `${SITE_URL}${path}`,
    price: PRICING.issuance,
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'Organization', name: SITE_NAME },
    priceSpecification: [
      {
        '@type': 'UnitPriceSpecification',
        name: seo.issuanceName,
        price: PRICING.issuance,
        priceCurrency: 'EUR',
      },
      {
        '@type': 'UnitPriceSpecification',
        name: seo.feeName,
        price: PRICING.feePercent,
        priceCurrency: 'EUR',
        unitText: seo.feeUnit,
        eligibleTransactionVolume: {
          '@type': 'PriceSpecification',
          minPrice: PRICING.topUpMin,
          maxPrice: PRICING.topUpMax,
          priceCurrency: 'EUR',
        },
      },
    ],
  }
}

export function productSummarySchema(locale: Locale) {
  const { seo } = getDictionary(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: seo.productName,
    description: seo.productDescription,
    brand: { '@type': 'Brand', name: SITE_NAME },
    category: seo.category,
    offers: offerSchema(locale, localePath(locale, '/catalog')),
  }
}

export function catalogSchema(locale: Locale) {
  const { seo, countries } = getDictionary(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: seo.catalogName,
    itemListElement: BIN_CATALOG.map((bin, index) => {
      const country = countries[bin.countryCode]
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          sku: bin.code,
          name: seo.catalogItemName(country, bin.network, bin.type),
          description: seo.catalogItemDescription(country, bin.network, bin.currency),
          brand: { '@type': 'Brand', name: SITE_NAME },
          offers: offerSchema(locale, `${localePath(locale, '/catalog')}#${bin.code.toLowerCase()}`),
        },
      }
    }),
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}
