import { INTL_LOCALE, type Locale } from '@/lib/i18n'

export const SITE_URL = 'https://adbinpay.com'
export const SITE_NAME = 'AdBinPay'
export const SUPPORT_EMAIL = 'support@adbinpay.com'

export const PRICING = {
  issuance: 50,
  topUpMin: 100,
  topUpMax: 2000,
  feePercent: 6,
} as const

export const formatEuro = (value: number, locale: Locale = 'it') =>
  new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)

export const orderHref = (subject: string) =>
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`

export type BinProduct = {
  code: string
  countryCode: 'IT' | 'US'
  network: 'Visa' | 'Mastercard'
  type: string
  currency: 'EUR' | 'USD'
  binMask: string
  secure3d: boolean
}

export const BIN_CATALOG: BinProduct[] = [
  {
    code: 'IT-VB',
    countryCode: 'IT',
    network: 'Visa',
    type: 'Business Debit',
    currency: 'EUR',
    binMask: '4•••••',
    secure3d: true,
  },
  {
    code: 'IT-MC',
    countryCode: 'IT',
    network: 'Mastercard',
    type: 'Prepaid Corporate',
    currency: 'EUR',
    binMask: '5•••••',
    secure3d: true,
  },
  {
    code: 'US-VC',
    countryCode: 'US',
    network: 'Visa',
    type: 'Commercial Debit',
    currency: 'USD',
    binMask: '4•••••',
    secure3d: true,
  },
  {
    code: 'US-MW',
    countryCode: 'US',
    network: 'Mastercard',
    type: 'World Business',
    currency: 'USD',
    binMask: '5•••••',
    secure3d: true,
  },
]

export type Faq = { question: string; answer: string }
