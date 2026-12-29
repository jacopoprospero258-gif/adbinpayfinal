import { PRICING, formatEuro, type Faq } from '@/lib/site'

const eur = (value: number) => formatEuro(value, 'it')
const { issuance, topUpMin, topUpMax, feePercent } = PRICING

const virtualCardFaq: Faq[] = [
  {
    question: 'Quanto costa acquistare una carta virtuale BIN?',
    answer: `L'emissione di ogni carta virtuale costa ${eur(issuance)} una tantum. Non ci sono canoni mensili: paghi solo la commissione del ${feePercent}% sulle ricariche.`,
  },
  {
    question: 'Quali sono i limiti di ricarica?',
    answer: `Ogni ricarica va da un minimo di ${eur(topUpMin)} a un massimo di ${eur(topUpMax)}. Su ogni importo ricaricato si applica una commissione del ${feePercent}%.`,
  },
  {
    question: 'Posso scegliere tra BIN Italia e BIN USA?',
    answer:
      'Sì. Il catalogo include BIN emessi in Italia (EUR) e negli USA (USD), su circuito Visa e Mastercard. Scegli il BIN in base al paese delle piattaforme o dei fornitori che devi pagare.',
  },
  {
    question: 'Come posso ricaricare la carta?',
    answer:
      'Puoi ricaricare con bonifico SEPA oppure in criptovaluta (USDT, USDC, BTC). Le ricariche in cripto vengono convertite al cambio del momento e accreditate dopo la conferma on-chain.',
  },
  {
    question: 'Le carte supportano 3D Secure?',
    answer:
      'Sì, tutte le carte del catalogo supportano 3D Secure. I codici di conferma vengono inviati al titolare verificato.',
  },
  {
    question: 'In quanto tempo ricevo la carta?',
    answer:
      'Dopo la verifica dell’account e il pagamento dell’emissione, i dati della carta virtuale sono disponibili di norma entro 24 ore lavorative.',
  },
]

const guidesFaq: Faq[] = [
  {
    question: 'Che cos’è un BIN di una carta?',
    answer:
      'Il BIN (Bank Identification Number) sono le prime 6–8 cifre del numero di carta. Indica la banca emittente, il circuito (Visa o Mastercard), il tipo di carta e il paese di emissione.',
  },
  {
    question: 'Quale BIN scegliere per le campagne pubblicitarie?',
    answer:
      'Scegli un BIN dello stesso paese e valuta dell’account pubblicitario: BIN Italia in EUR per account europei, BIN USA in USD per account fatturati in dollari.',
  },
  {
    question: 'Come si calcola la commissione sulle ricariche in cripto?',
    answer: `La commissione è del ${feePercent}% sull’importo ricaricato, uguale per bonifico e cripto. Su una ricarica di 500€ ricevi 470€ disponibili sulla carta.`,
  },
  {
    question: 'Posso usare le carte per attività vietate dalle piattaforme?',
    answer:
      'No. Le carte vanno usate solo per pagamenti leciti e nel rispetto dei termini delle piattaforme. L’uso improprio comporta il blocco della carta, come indicato nelle Regole.',
  },
]

export const it = {
  meta: {
    defaultTitle: 'Acquista carte BIN online | AdBinPay',
    description: `Acquista carte virtuali BIN Italia e USA per ads online ed e-commerce. Emissione ${issuance}€, ricariche da ${topUpMin}€ a ${topUpMax}€ con commissione ${feePercent}%.`,
  },
  common: {
    skipToContent: 'Vai al contenuto',
    mainNav: 'Navigazione principale',
    mobileNav: 'Navigazione mobile',
    languageNav: 'Lingua',
    homeLabel: 'AdBinPay – home',
    buyCard: 'Acquista carta',
    buyBinCard: 'Acquista carta BIN',
    buy: 'Acquista',
    orderNow: 'Ordina ora',
    defaultOrderSubject: 'Richiesta carta BIN',
    yes: 'Sì',
    no: 'No',
    step: 'Passo',
  },
  nav: {
    home: 'Home',
    catalog: 'Catalogo BIN',
    virtualCards: 'Carte virtuali',
    guides: 'Guide',
    about: 'Chi siamo',
    rules: 'Regole',
  },
  footer: {
    tagline: `Carte virtuali BIN Italia e USA per ads online ed e-commerce. Emissione ${eur(issuance)}, ricariche ${eur(topUpMin)}–${eur(topUpMax)} al ${feePercent}%.`,
    quickLinks: 'Link rapidi',
    support: 'Supporto',
    responseTime: 'Rispondiamo entro 24 ore lavorative, dal lunedì al venerdì.',
    legal: 'Le carte sono destinate esclusivamente a pagamenti leciti, nel rispetto delle',
    legalLink: 'Regole d’uso',
  },
  priceStrip: [
    { label: 'Emissione carta', value: eur(issuance), note: 'una tantum, nessun canone' },
    { label: 'Ricarica', value: `${eur(topUpMin)}–${eur(topUpMax)}`, note: 'per singola operazione' },
    { label: 'Commissione', value: `${feePercent}%`, note: 'sull’importo ricaricato' },
  ],
  countries: { IT: 'Italia', US: 'USA' },
  binCatalog: {
    currency: 'Valuta',
    bestForLabel: 'Ideale per',
    issuance: 'emissione',
    topUp: 'ricarica',
    bestFor: {
      'IT-VB': ['Meta Ads', 'Google Ads', 'E-commerce UE'],
      'IT-MC': ['TikTok Ads', 'SaaS e abbonamenti', 'Marketplace UE'],
      'US-VC': ['Google Ads USA', 'Fornitori USA', 'Tool di marketing'],
      'US-MW': ['Meta Ads USA', 'Hosting e cloud', 'Pagamenti ricorrenti'],
    } as Record<string, string[]>,
    orderSubject: (code: string, country: string, network: string) =>
      `Acquisto carta BIN ${code} (${country} ${network})`,
  },
  virtualCard: {
    ariaLabel: (network: string, country: string, currency: string) =>
      `Carta virtuale ${network} BIN ${country}, valuta ${currency}`,
  },
  home: {
    metaTitle: 'Acquista carte BIN online – carte virtuali Italia e USA | AdBinPay',
    metaDescription: `Compra carte virtuali BIN Italia e USA per ads online ed e-commerce. Emissione ${issuance}€, ricariche ${topUpMin}–${topUpMax}€ al ${feePercent}%, anche in cripto.`,
    eyebrow: 'Carte virtuali ricaricabili · BIN Italia & USA',
    title: 'Acquista carte BIN online per le tue ads',
    intro: `Compra carte virtuali BIN emesse in Italia o negli USA, pronte per pagare campagne pubblicitarie e servizi online. Emissione a ${eur(issuance)}, ricariche da ${eur(topUpMin)} a ${eur(topUpMax)} con commissione fissa del ${feePercent}%.`,
    catalogCta: 'Vedi catalogo BIN',
    pricing: {
      eyebrow: 'Prezzi trasparenti',
      title: `Carte virtuali ricaricabili al ${feePercent}%: costi chiari prima di comprare`,
      text: 'Nessun canone mensile, nessun costo nascosto. Paghi l’emissione una volta e la commissione solo quando ricarichi.',
    },
    catalog: {
      eyebrow: 'Catalogo',
      title: 'Comprare carte virtuali BIN Italia e USA',
      link: 'Tutti i BIN disponibili',
    },
    steps: {
      eyebrow: 'Ordine',
      title: 'Come acquistare una carta BIN',
      items: [
        { title: 'Scegli il BIN', text: 'Italia in EUR o USA in USD, su circuito Visa o Mastercard.' },
        {
          title: 'Paga l’emissione',
          text: `${eur(issuance)} una tantum. Ricevi i dati della carta entro 24 ore lavorative.`,
        },
        {
          title: 'Ricarica e paga',
          text: `Da ${eur(topUpMin)} a ${eur(topUpMax)} per ricarica, commissione ${feePercent}%.`,
        },
      ],
    },
    useCases: {
      eyebrow: 'Utilizzi',
      title: 'Per media buying, e-commerce e pagamenti in cripto',
      link: 'Leggi le guide',
      items: [
        {
          title: 'Media buying',
          text: 'Una carta per ogni account pubblicitario: Meta Ads, Google Ads, TikTok Ads. Budget separati e addebiti tracciabili.',
        },
        {
          title: 'E-commerce',
          text: 'Paga fornitori, app e abbonamenti SaaS con carte dedicate, senza esporre il conto aziendale.',
        },
        {
          title: 'Ricarica in cripto',
          text: `Alimenta le carte con USDT, USDC o BTC oltre al bonifico SEPA. Stessa commissione del ${feePercent}%.`,
        },
      ],
    },
    faqTitle: 'Domande frequenti',
    cta: {
      title: 'Pronto a comprare la tua carta BIN?',
      text: `Scrivici il BIN scelto: ti inviamo istruzioni di pagamento per l’emissione da ${eur(issuance)}.`,
    },
  },
  catalogPage: {
    metaTitle: `Catalogo carte BIN – emissione ${issuance}€, ricarica ${feePercent}% | AdBinPay`,
    metaDescription: `Acquista carte virtuali BIN Italia e USA: emissione ${issuance}€, ricariche da ${topUpMin}€ a ${topUpMax}€ con commissione ${feePercent}%. Visa e Mastercard, 3D Secure.`,
    eyebrow: 'Catalogo BIN',
    title: 'Catalogo carte BIN: acquista BIN Italia e USA',
    intro: `Ogni carta costa ${eur(issuance)} di emissione. Ricariche da ${eur(topUpMin)} a ${eur(topUpMax)} con commissione del ${feePercent}%. Scegli paese, circuito e valuta.`,
    availableTitle: 'BIN disponibili per l’acquisto',
    availableText:
      'Tutte le carte sono virtuali, ricaricabili e con 3D Secure. Le cifre complete del BIN vengono comunicate al momento dell’emissione.',
    chooseTitle: 'BIN Italia o BIN USA?',
    itLabel: 'BIN Italia (EUR)',
    itText: 'indicato per account pubblicitari e fornitori fatturati in euro. Nessuna conversione valutaria.',
    usLabel: 'BIN USA (USD)',
    usText:
      'indicato per account e servizi statunitensi fatturati in dollari, evitando i costi di cambio della tua banca.',
    cta: {
      title: 'Hai scelto il BIN?',
      text: 'Inviaci il codice del BIN e ricevi le istruzioni per l’emissione.',
    },
  },
  virtualCardsPage: {
    metaTitle: `Carte virtuali ricaricabili ${feePercent}% – emissione ${issuance}€ | AdBinPay`,
    metaDescription: `Compra carte virtuali ricaricabili BIN Italia e USA: emissione ${issuance}€, ricariche da ${topUpMin}€ a ${topUpMax}€ con commissione ${feePercent}%. Ricarica con bonifico o cripto.`,
    eyebrow: 'Carte virtuali',
    title: `Carte virtuali ricaricabili al ${feePercent}%: emissione e limiti di ricarica`,
    intro: `Ogni carta virtuale BIN si emette a ${eur(issuance)} e si ricarica da ${eur(topUpMin)} a ${eur(topUpMax)} per operazione, con commissione fissa del ${feePercent}%.`,
    orderLabel: 'Acquista carta virtuale',
    includesTitle: 'Cosa include la carta',
    features: [
      'Numero, scadenza e CVV disponibili subito dopo l’emissione',
      '3D Secure su tutte le carte',
      'Ricarica con bonifico SEPA o criptovalute (USDT, USDC, BTC)',
      'Nessun canone mensile o costo di inattività',
      'Supporto in italiano e inglese via email',
    ],
    limitsTitle: 'Limiti di ricarica ed esempi di commissione',
    limitsText: `Minimo ${eur(topUpMin)}, massimo ${eur(topUpMax)} per singola ricarica. La commissione del ${feePercent}% viene trattenuta sull’importo ricaricato.`,
    tableCaption: `Esempi di ricarica con commissione del ${feePercent}%`,
    colTopUp: 'Ricarica',
    colFee: `Commissione ${feePercent}%`,
    colNet: 'Disponibile sulla carta',
    faqTitle: 'Domande sulle carte virtuali BIN',
    cta: {
      title: 'Emetti la tua carta virtuale',
      text: `${eur(issuance)} di emissione, poi ricarichi solo quando serve.`,
    },
  },
  guidesPage: {
    metaTitle: 'Guide carte BIN: ads online, e-commerce e ricarica in cripto | AdBinPay',
    metaDescription: `Guide pratiche per acquistare e usare carte virtuali BIN: scegliere il BIN per le ads, pagamenti e-commerce, ricarica in cripto e calcolo della commissione ${feePercent}%.`,
    eyebrow: 'Guide',
    title: 'Guide per acquistare e usare le carte BIN',
    intro: 'Come scegliere il BIN giusto, organizzare la spesa pubblicitaria e ricaricare le carte in cripto.',
    tocLabel: 'Indice delle guide',
    faqTitle: 'Domande frequenti sui BIN',
    cta: {
      title: 'Passa dalla teoria alla pratica',
      text: 'Scegli un BIN dal catalogo e ordina la tua prima carta virtuale.',
    },
  },
  guides: [
    {
      id: 'carte-bin-ads',
      title: 'Come usare le carte BIN per le campagne ads online',
      category: 'Media buying',
      summary:
        'Perché separare la spesa pubblicitaria su carte dedicate, come scegliere il BIN in base al paese dell’account e come tenere sotto controllo il budget.',
      body: [
        'Usare una carta virtuale dedicata per ciascun account pubblicitario rende la contabilità più chiara: ogni addebito è riconducibile a una sola campagna o a un solo cliente.',
        'Il BIN identifica il paese e il circuito di emissione. Per account Meta Ads o Google Ads fatturati in euro conviene un BIN Italia in EUR, per account in dollari un BIN USA evita costi di conversione.',
        `Imposta ricariche coerenti con il budget giornaliero: con limiti da ${eur(topUpMin)} a ${eur(topUpMax)} per ricarica puoi alimentare la carta in modo graduale senza immobilizzare liquidità.`,
      ],
    },
    {
      id: 'carte-virtuali-ecommerce',
      title: 'Carte virtuali per e-commerce: fornitori, SaaS e abbonamenti',
      category: 'E-commerce',
      summary:
        'Come organizzare i pagamenti ricorrenti di un negozio online con carte virtuali separate per fornitori, piattaforme e strumenti.',
      body: [
        'Un negozio online paga decine di servizi: piattaforma e-commerce, app, email marketing, logistica. Assegnare una carta a ciascuna categoria limita l’impatto di un addebito imprevisto.',
        'Per i fornitori statunitensi una carta in USD riduce le commissioni di cambio applicate dalla tua banca.',
        'Quando un servizio non serve più, basta non ricaricare la carta collegata: nessun rinnovo indesiderato.',
      ],
    },
    {
      id: 'ricarica-cripto',
      title: 'Ricarica in cripto: come funziona passo dopo passo',
      category: 'Ricarica in cripto',
      summary: `Reti supportate, tempi di conferma, conversione e calcolo della commissione del ${feePercent}% sulle ricariche in stablecoin e BTC.`,
      body: [
        `Dall’area cliente scegli l’importo da ricaricare (minimo ${eur(topUpMin)}, massimo ${eur(topUpMax)}) e la valuta: USDT, USDC o BTC. Ricevi un indirizzo di deposito valido per quella sola ricarica.`,
        `Dopo le conferme richieste dalla rete, l’importo viene convertito e accreditato sulla carta al netto della commissione del ${feePercent}%. Esempio: ricarica di 1.000€ → 940€ disponibili.`,
        'Invia sempre sulla rete indicata: un trasferimento su rete diversa non può essere recuperato automaticamente.',
      ],
    },
  ],
  aboutPage: {
    metaTitle: 'Chi siamo – AdBinPay, carte virtuali BIN per aziende e marketer',
    metaDescription:
      'AdBinPay fornisce carte virtuali BIN Italia e USA per pagare ads online, fornitori e servizi digitali, con prezzi trasparenti e supporto in italiano e inglese.',
    eyebrow: 'Chi siamo',
    title: 'Carte virtuali BIN pensate per chi lavora online',
    intro:
      'AdBinPay nasce per semplificare i pagamenti di marketer, agenzie ed e-commerce: carte dedicate per ogni spesa, BIN Italia e USA, ricariche flessibili.',
    valuesTitle: 'Come lavoriamo',
    values: [
      {
        title: 'Prezzi trasparenti',
        text: 'Emissione e commissione dichiarate prima dell’acquisto. Nessun canone, nessun costo nascosto.',
      },
      {
        title: 'Uso conforme',
        text: 'Verifichiamo ogni cliente e accettiamo solo attività lecite, nel rispetto delle regole delle piattaforme.',
      },
      {
        title: 'Supporto umano',
        text: 'Un team che risponde in italiano e inglese via email, entro 24 ore lavorative.',
      },
    ],
    contactTitle: 'Contatti',
    contactText: 'Per ordini, ricariche e assistenza scrivi a',
    cta: { title: 'Inizia con una carta', text: 'Scegli il BIN e ordina la tua prima carta virtuale.' },
  },
  rulesPage: {
    metaTitle: 'Regole d’uso delle carte BIN | AdBinPay',
    metaDescription: `Regole d’uso, condizioni di emissione (${issuance}€), limiti di ricarica (${topUpMin}–${topUpMax}€, ${feePercent}%) e attività vietate per le carte virtuali AdBinPay.`,
    eyebrow: 'Regole',
    title: 'Regole d’uso delle carte virtuali BIN',
    intro:
      'Condizioni che si applicano a ogni carta emessa da AdBinPay. Acquistando una carta accetti queste regole.',
    sections: [
      {
        title: 'Verifica del cliente',
        items: [
          'Ogni account è soggetto a verifica dell’identità (persona fisica o società) prima dell’emissione.',
          'I dati forniti devono essere veritieri e aggiornati.',
        ],
      },
      {
        title: 'Emissione e ricariche',
        items: [
          `L’emissione di ogni carta costa ${eur(issuance)} e non è rimborsabile dopo il rilascio dei dati.`,
          `Ogni ricarica va da ${eur(topUpMin)} a ${eur(topUpMax)}; si applica una commissione del ${feePercent}%.`,
          'Le ricariche in cripto vengono accreditate solo se inviate sulla rete indicata.',
        ],
      },
      {
        title: 'Attività vietate',
        items: [
          'Pagamenti legati a frodi, riciclaggio, beni o servizi illegali.',
          'Elusione di blocchi, verifiche o policy delle piattaforme pubblicitarie.',
          'Cessione delle carte a terzi non verificati.',
        ],
      },
      {
        title: 'Sospensione',
        items: [
          'In caso di uso improprio la carta viene bloccata e i fondi trattenuti secondo la normativa applicabile.',
          'Le segnalazioni delle autorità competenti vengono gestite secondo legge.',
        ],
      },
    ],
    questions: 'Domande sulle regole? Scrivi a',
  },
  faq: {
    virtualCards: virtualCardFaq,
    guides: guidesFaq,
  },
  seo: {
    productName: 'Carta virtuale BIN ricaricabile',
    productDescription: `Carte virtuali BIN Italia e USA per ads online ed e-commerce. Emissione ${issuance}€, ricariche da ${topUpMin}€ a ${topUpMax}€ con commissione ${feePercent}%.`,
    category: 'Carte prepagate virtuali',
    issuanceName: 'Emissione carta virtuale',
    feeName: `Commissione ricarica ${feePercent}% (da ${topUpMin}€ a ${topUpMax}€)`,
    feeUnit: 'percentuale sull’importo ricaricato',
    catalogName: 'Catalogo carte BIN',
    catalogItemName: (country: string, network: string, type: string) =>
      `Carta virtuale BIN ${country} ${network} ${type}`,
    catalogItemDescription: (country: string, network: string, currency: string) =>
      `BIN ${country} su circuito ${network}, valuta ${currency}, 3D Secure. Emissione ${issuance}€, ricariche ${topUpMin}–${topUpMax}€ al ${feePercent}%.`,
  },
}

export type Dictionary = typeof it
