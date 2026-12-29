import { PRICING, formatEuro, type Faq } from '@/lib/site'
import type { Dictionary } from './it'

const eur = (value: number) => formatEuro(value, 'en')
const { issuance, topUpMin, topUpMax, feePercent } = PRICING

const virtualCardFaq: Faq[] = [
  {
    question: 'How much does a BIN virtual card cost?',
    answer: `Issuing each virtual card costs a one-off ${eur(issuance)}. There are no monthly fees: you only pay a ${feePercent}% fee on top-ups.`,
  },
  {
    question: 'What are the top-up limits?',
    answer: `Each top-up ranges from a minimum of ${eur(topUpMin)} to a maximum of ${eur(topUpMax)}. A ${feePercent}% fee applies to every amount topped up.`,
  },
  {
    question: 'Can I choose between an Italian BIN and a US BIN?',
    answer:
      'Yes. The catalog includes BINs issued in Italy (EUR) and the USA (USD), on the Visa and Mastercard networks. Pick the BIN that matches the country of the platforms or suppliers you need to pay.',
  },
  {
    question: 'How can I top up the card?',
    answer:
      'You can top up by SEPA bank transfer or in cryptocurrency (USDT, USDC, BTC). Crypto top-ups are converted at the current exchange rate and credited after on-chain confirmation.',
  },
  {
    question: 'Do the cards support 3D Secure?',
    answer:
      'Yes, every card in the catalog supports 3D Secure. Confirmation codes are sent to the verified cardholder.',
  },
  {
    question: 'How soon will I receive the card?',
    answer:
      'Once your account is verified and the issuance fee is paid, the virtual card details are usually available within 24 business hours.',
  },
]

const guidesFaq: Faq[] = [
  {
    question: 'What is a card BIN?',
    answer:
      'The BIN (Bank Identification Number) is the first 6–8 digits of a card number. It identifies the issuing bank, the network (Visa or Mastercard), the card type and the country of issue.',
  },
  {
    question: 'Which BIN should I choose for ad campaigns?',
    answer:
      'Choose a BIN from the same country and currency as your ad account: an Italian BIN in EUR for European accounts, a US BIN in USD for accounts billed in dollars.',
  },
  {
    question: 'How is the fee on crypto top-ups calculated?',
    answer: `The fee is ${feePercent}% of the amount topped up, the same for bank transfer and crypto. On a €500 top-up you get €470 available on the card.`,
  },
  {
    question: 'Can I use the cards for activities the platforms prohibit?',
    answer:
      'No. The cards may only be used for lawful payments and in line with each platform’s terms. Misuse leads to the card being blocked, as set out in the Rules.',
  },
]

export const en: Dictionary = {
  meta: {
    defaultTitle: 'Buy BIN cards online | AdBinPay',
    description: `Buy Italian and US BIN virtual cards for online ads and e-commerce. €${issuance} issuance, top-ups from €${topUpMin} to €${topUpMax} with a ${feePercent}% fee.`,
  },
  common: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    languageNav: 'Language',
    homeLabel: 'AdBinPay – home',
    buyCard: 'Buy a card',
    buyBinCard: 'Buy a BIN card',
    buy: 'Buy',
    orderNow: 'Order now',
    defaultOrderSubject: 'BIN card request',
    yes: 'Yes',
    no: 'No',
    step: 'Step',
  },
  nav: {
    home: 'Home',
    catalog: 'BIN catalog',
    virtualCards: 'Virtual cards',
    guides: 'Guides',
    about: 'About us',
    rules: 'Rules',
  },
  footer: {
    tagline: `Italian and US BIN virtual cards for online ads and e-commerce. ${eur(issuance)} issuance, ${eur(topUpMin)}–${eur(topUpMax)} top-ups at ${feePercent}%.`,
    quickLinks: 'Quick links',
    support: 'Support',
    responseTime: 'We reply within 24 business hours, Monday to Friday.',
    legal: 'Cards are intended exclusively for lawful payments, in accordance with the',
    legalLink: 'Terms of use',
  },
  priceStrip: [
    { label: 'Card issuance', value: eur(issuance), note: 'one-off, no monthly fee' },
    { label: 'Top-up', value: `${eur(topUpMin)}–${eur(topUpMax)}`, note: 'per transaction' },
    { label: 'Fee', value: `${feePercent}%`, note: 'of the amount topped up' },
  ],
  countries: { IT: 'Italy', US: 'USA' },
  binCatalog: {
    currency: 'Currency',
    bestForLabel: 'Best for',
    issuance: 'issuance',
    topUp: 'top-up',
    bestFor: {
      'IT-VB': ['Meta Ads', 'Google Ads', 'EU e-commerce'],
      'IT-MC': ['TikTok Ads', 'SaaS & subscriptions', 'EU marketplaces'],
      'US-VC': ['Google Ads USA', 'US suppliers', 'Marketing tools'],
      'US-MW': ['Meta Ads USA', 'Hosting & cloud', 'Recurring payments'],
    },
    orderSubject: (code: string, country: string, network: string) =>
      `BIN card order ${code} (${country} ${network})`,
  },
  virtualCard: {
    ariaLabel: (network: string, country: string, currency: string) =>
      `${network} virtual card, ${country} BIN, ${currency} currency`,
  },
  home: {
    metaTitle: 'Buy BIN cards online – Italian & US virtual cards | AdBinPay',
    metaDescription: `Buy Italian and US BIN virtual cards for online ads and e-commerce. €${issuance} issuance, €${topUpMin}–${topUpMax} top-ups at ${feePercent}%, crypto accepted.`,
    eyebrow: 'Reloadable virtual cards · Italy & USA BINs',
    title: 'Buy BIN cards online for your ads',
    intro: `Get virtual BIN cards issued in Italy or the USA, ready to pay for ad campaigns and online services. ${eur(issuance)} issuance, top-ups from ${eur(topUpMin)} to ${eur(topUpMax)} with a flat ${feePercent}% fee.`,
    catalogCta: 'View BIN catalog',
    pricing: {
      eyebrow: 'Transparent pricing',
      title: `Reloadable virtual cards at ${feePercent}%: clear costs before you buy`,
      text: 'No monthly fees, no hidden costs. Pay for issuance once and the fee only when you top up.',
    },
    catalog: {
      eyebrow: 'Catalog',
      title: 'Buy Italian and US BIN virtual cards',
      link: 'All available BINs',
    },
    steps: {
      eyebrow: 'Ordering',
      title: 'How to buy a BIN card',
      items: [
        { title: 'Choose the BIN', text: 'Italy in EUR or USA in USD, on Visa or Mastercard.' },
        {
          title: 'Pay for issuance',
          text: `${eur(issuance)} one-off. Receive your card details within 24 business hours.`,
        },
        {
          title: 'Top up and pay',
          text: `${eur(topUpMin)} to ${eur(topUpMax)} per top-up, ${feePercent}% fee.`,
        },
      ],
    },
    useCases: {
      eyebrow: 'Use cases',
      title: 'For media buying, e-commerce and crypto payments',
      link: 'Read the guides',
      items: [
        {
          title: 'Media buying',
          text: 'One card per ad account: Meta Ads, Google Ads, TikTok Ads. Separate budgets and traceable charges.',
        },
        {
          title: 'E-commerce',
          text: 'Pay suppliers, apps and SaaS subscriptions with dedicated cards, without exposing your business account.',
        },
        {
          title: 'Crypto top-ups',
          text: `Fund your cards with USDT, USDC or BTC as well as SEPA transfer. Same ${feePercent}% fee.`,
        },
      ],
    },
    faqTitle: 'Frequently asked questions',
    cta: {
      title: 'Ready to buy your BIN card?',
      text: `Tell us which BIN you chose: we’ll send payment instructions for the ${eur(issuance)} issuance.`,
    },
  },
  catalogPage: {
    metaTitle: `BIN card catalog – €${issuance} issuance, ${feePercent}% top-up | AdBinPay`,
    metaDescription: `Buy Italian and US BIN virtual cards: €${issuance} issuance, top-ups from €${topUpMin} to €${topUpMax} with a ${feePercent}% fee. Visa and Mastercard, 3D Secure.`,
    eyebrow: 'BIN catalog',
    title: 'BIN card catalog: buy Italian and US BINs',
    intro: `Each card costs ${eur(issuance)} to issue. Top-ups from ${eur(topUpMin)} to ${eur(topUpMax)} with a ${feePercent}% fee. Choose country, network and currency.`,
    availableTitle: 'BINs available to buy',
    availableText:
      'All cards are virtual, reloadable and 3D Secure. The full BIN digits are shared at the time of issuance.',
    chooseTitle: 'Italian BIN or US BIN?',
    itLabel: 'Italian BIN (EUR)',
    itText: 'suited to ad accounts and suppliers billed in euros. No currency conversion.',
    usLabel: 'US BIN (USD)',
    usText: 'suited to US accounts and services billed in dollars, avoiding your bank’s exchange fees.',
    cta: {
      title: 'Picked your BIN?',
      text: 'Send us the BIN code and receive the issuance instructions.',
    },
  },
  virtualCardsPage: {
    metaTitle: `Reloadable virtual cards ${feePercent}% – €${issuance} issuance | AdBinPay`,
    metaDescription: `Buy reloadable Italian and US BIN virtual cards: €${issuance} issuance, top-ups from €${topUpMin} to €${topUpMax} with a ${feePercent}% fee. Top up by bank transfer or crypto.`,
    eyebrow: 'Virtual cards',
    title: `Reloadable virtual cards at ${feePercent}%: issuance and top-up limits`,
    intro: `Each BIN virtual card is issued for ${eur(issuance)} and topped up from ${eur(topUpMin)} to ${eur(topUpMax)} per transaction, with a flat ${feePercent}% fee.`,
    orderLabel: 'Buy a virtual card',
    includesTitle: 'What the card includes',
    features: [
      'Card number, expiry date and CVV available right after issuance',
      '3D Secure on every card',
      'Top up by SEPA transfer or cryptocurrency (USDT, USDC, BTC)',
      'No monthly or inactivity fees',
      'Email support in English and Italian',
    ],
    limitsTitle: 'Top-up limits and fee examples',
    limitsText: `Minimum ${eur(topUpMin)}, maximum ${eur(topUpMax)} per top-up. The ${feePercent}% fee is deducted from the amount topped up.`,
    tableCaption: `Top-up examples with a ${feePercent}% fee`,
    colTopUp: 'Top-up',
    colFee: `${feePercent}% fee`,
    colNet: 'Available on card',
    faqTitle: 'Questions about BIN virtual cards',
    cta: {
      title: 'Issue your virtual card',
      text: `${eur(issuance)} issuance, then top up only when you need to.`,
    },
  },
  guidesPage: {
    metaTitle: 'BIN card guides: online ads, e-commerce and crypto top-ups | AdBinPay',
    metaDescription: `Practical guides to buying and using BIN virtual cards: choosing a BIN for ads, e-commerce payments, crypto top-ups and how the ${feePercent}% fee is calculated.`,
    eyebrow: 'Guides',
    title: 'Guides to buying and using BIN cards',
    intro: 'How to choose the right BIN, organize ad spend and top up your cards with crypto.',
    tocLabel: 'Guide index',
    faqTitle: 'Frequently asked questions about BINs',
    cta: {
      title: 'From theory to practice',
      text: 'Choose a BIN from the catalog and order your first virtual card.',
    },
  },
  guides: [
    {
      id: 'bin-cards-ads',
      title: 'How to use BIN cards for online ad campaigns',
      category: 'Media buying',
      summary:
        'Why to separate ad spend onto dedicated cards, how to choose the BIN based on the account’s country, and how to keep your budget under control.',
      body: [
        'Using a dedicated virtual card for each ad account makes bookkeeping clearer: every charge can be traced to a single campaign or client.',
        'The BIN identifies the country and network of issue. For Meta Ads or Google Ads accounts billed in euros an Italian BIN in EUR works best; for accounts in dollars a US BIN avoids conversion costs.',
        `Set top-ups in line with your daily budget: with limits of ${eur(topUpMin)} to ${eur(topUpMax)} per top-up you can fund the card gradually without tying up cash.`,
      ],
    },
    {
      id: 'virtual-cards-ecommerce',
      title: 'Virtual cards for e-commerce: suppliers, SaaS and subscriptions',
      category: 'E-commerce',
      summary:
        'How to organize an online store’s recurring payments with separate virtual cards for suppliers, platforms and tools.',
      body: [
        'An online store pays for dozens of services: e-commerce platform, apps, email marketing, logistics. Assigning one card per category limits the impact of an unexpected charge.',
        'For US suppliers, a USD card reduces the exchange fees charged by your bank.',
        'When you no longer need a service, simply stop topping up the linked card: no unwanted renewals.',
      ],
    },
    {
      id: 'crypto-top-up',
      title: 'Crypto top-ups: how it works step by step',
      category: 'Crypto top-ups',
      summary: `Supported networks, confirmation times, conversion and how the ${feePercent}% fee is calculated on stablecoin and BTC top-ups.`,
      body: [
        `In the client area choose the amount to top up (minimum ${eur(topUpMin)}, maximum ${eur(topUpMax)}) and the currency: USDT, USDC or BTC. You receive a deposit address valid for that top-up only.`,
        `After the required network confirmations, the amount is converted and credited to the card net of the ${feePercent}% fee. Example: a €1,000 top-up → €940 available.`,
        'Always send on the network shown: a transfer on a different network cannot be recovered automatically.',
      ],
    },
  ],
  aboutPage: {
    metaTitle: 'About us – AdBinPay, BIN virtual cards for businesses and marketers',
    metaDescription:
      'AdBinPay provides Italian and US BIN virtual cards to pay for online ads, suppliers and digital services, with transparent pricing and support in English and Italian.',
    eyebrow: 'About us',
    title: 'BIN virtual cards built for people who work online',
    intro:
      'AdBinPay was created to simplify payments for marketers, agencies and e-commerce businesses: a dedicated card for every expense, Italian and US BINs, flexible top-ups.',
    valuesTitle: 'How we work',
    values: [
      {
        title: 'Transparent pricing',
        text: 'Issuance and fees stated before you buy. No monthly fees, no hidden costs.',
      },
      {
        title: 'Compliant use',
        text: 'We verify every customer and accept only lawful activity, in line with platform rules.',
      },
      {
        title: 'Human support',
        text: 'A team that replies by email in English and Italian, within 24 business hours.',
      },
    ],
    contactTitle: 'Contact',
    contactText: 'For orders, top-ups and support, email',
    cta: { title: 'Start with one card', text: 'Choose a BIN and order your first virtual card.' },
  },
  rulesPage: {
    metaTitle: 'BIN card terms of use | AdBinPay',
    metaDescription: `Terms of use, issuance conditions (€${issuance}), top-up limits (€${topUpMin}–${topUpMax}, ${feePercent}%) and prohibited activities for AdBinPay virtual cards.`,
    eyebrow: 'Rules',
    title: 'Terms of use for BIN virtual cards',
    intro: 'Conditions that apply to every card issued by AdBinPay. By buying a card you accept these rules.',
    sections: [
      {
        title: 'Customer verification',
        items: [
          'Every account is subject to identity verification (individual or company) before issuance.',
          'The information provided must be accurate and up to date.',
        ],
      },
      {
        title: 'Issuance and top-ups',
        items: [
          `Issuing each card costs ${eur(issuance)} and is non-refundable once the card details have been released.`,
          `Each top-up ranges from ${eur(topUpMin)} to ${eur(topUpMax)}; a ${feePercent}% fee applies.`,
          'Crypto top-ups are only credited if sent on the network shown.',
        ],
      },
      {
        title: 'Prohibited activities',
        items: [
          'Payments linked to fraud, money laundering, or illegal goods or services.',
          'Circumventing advertising platforms’ restrictions, verifications or policies.',
          'Transferring cards to unverified third parties.',
        ],
      },
      {
        title: 'Suspension',
        items: [
          'In case of misuse the card is blocked and funds are withheld in accordance with applicable law.',
          'Reports from the competent authorities are handled in accordance with the law.',
        ],
      },
    ],
    questions: 'Questions about the rules? Email',
  },
  faq: {
    virtualCards: virtualCardFaq,
    guides: guidesFaq,
  },
  seo: {
    productName: 'Reloadable BIN virtual card',
    productDescription: `Italian and US BIN virtual cards for online ads and e-commerce. €${issuance} issuance, top-ups from €${topUpMin} to €${topUpMax} with a ${feePercent}% fee.`,
    category: 'Virtual prepaid cards',
    issuanceName: 'Virtual card issuance',
    feeName: `${feePercent}% top-up fee (€${topUpMin} to €${topUpMax})`,
    feeUnit: 'percentage of the amount topped up',
    catalogName: 'BIN card catalog',
    catalogItemName: (country: string, network: string, type: string) =>
      `${country} BIN virtual card ${network} ${type}`,
    catalogItemDescription: (country: string, network: string, currency: string) =>
      `${country} BIN on the ${network} network, ${currency} currency, 3D Secure. €${issuance} issuance, €${topUpMin}–${topUpMax} top-ups at ${feePercent}%.`,
  },
}
