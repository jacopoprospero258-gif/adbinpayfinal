import type { Metadata } from "next";
import Link from "next/link";

type PageProps = {
  params: Promise<{ lang: string }>;
};

const PRODUCTS = [
  {
    id: "profilo-piu-bm",
    categoryIt: "Combo pronta all'uso",
    categoryEn: "Ready combo",
    titleIt: "Profilo + Business Manager",
    titleEn: "Profile + Business Manager",
    priceIt: "30 €",
    priceEn: "€30",
    badgeIt: "Setup rapido",
    badgeEn: "Fast setup",
    visualCode: "PROFILE + BM",
    visualSubIt: "Asset & Role Pairing",
    visualSubEn: "Asset & Role Pairing",
    descIt:
      "Abbinamento operativo tra profilo configurato e Business Manager per avviare la gestione di pagine, pixel e ruoli senza perdere tempo.",
    descEn:
      "Operational pairing of a configured profile and Business Manager to manage pages, pixels, and roles cleanly.",
    specsIt: [
      "Profilo con 2FA e base operativa",
      "Collegamento iniziale con BM",
      "Pronto per abbinamento carte virtuali",
    ],
    specsEn: [
      "Profile with 2FA and baseline setup",
      "Initial BM pairing",
      "Ready for virtual card billing",
    ],
  },
  {
    id: "bm-verificato",
    categoryIt: "Asset aziendale",
    categoryEn: "Business asset",
    titleIt: "Business Manager Verificato",
    titleEn: "Verified Business Manager",
    priceIt: "160 €",
    priceEn: "€160",
    badgeIt: "Verifica completata",
    badgeEn: "Verified",
    visualCode: "VERIFIED BM",
    visualSubIt: "Multi-Account Hub",
    visualSubEn: "Multi-Account Hub",
    descIt:
      "Struttura aziendale verificata pensata per centralizzare domini, pixel, cataloghi e assegnazioni multi-account con separazione chiara dei ruoli.",
    descEn:
      "Verified business structure built to centralize domains, pixels, catalogs, and multi-account roles.",
    specsIt: [
      "Verifica aziendale completata",
      "Gestione ruoli e permessi separati",
      "Ideale per team e agenzie",
    ],
    specsEn: [
      "Completed business verification",
      "Separated team roles and access",
      "Built for teams and agencies",
    ],
  },
  {
    id: "profilo-farmato",
    categoryIt: "Profili Ads",
    categoryEn: "Ad Profiles",
    titleIt: "Profilo Farmato",
    titleEn: "Farmed Profile",
    priceIt: "20 €",
    priceEn: "€20",
    badgeIt: "2FA attiva",
    badgeEn: "2FA enabled",
    visualCode: "FARMED ID",
    visualSubIt: "2FA & Clean History",
    visualSubEn: "2FA & Clean History",
    descIt:
      "Profilo pubblicitario con foto coerente, autenticazione a due fattori (2FA) e cronologia ordinata per test, backup o rotazione operatori.",
    descEn:
      "Ad profile with consistent photo, 2FA, and clean history for testing, backup, or operator rotation.",
    specsIt: [
      "Credenziali e codici 2FA inclusi",
      "Identità visiva e dati ordinati",
      "Supporto al primo accesso",
    ],
    specsEn: [
      "Credentials and 2FA codes included",
      "Clean visual identity and setup",
      "First-login guidance",
    ],
  },
  {
    id: "ad-account",
    categoryIt: "Espansione campagne",
    categoryEn: "Campaign scaling",
    titleIt: "1 Ad Account",
    titleEn: "1 Ad Account",
    priceIt: "15 €",
    priceEn: "€15",
    badgeIt: "Slot singolo",
    badgeEn: "Single slot",
    visualCode: "1 AD ACCOUNT",
    visualSubIt: "Isolated Spend Slot",
    visualSubEn: "Isolated Spend Slot",
    descIt:
      "Account pubblicitario singolo per isolare budget, storico, pixel e reportistica di una specifica campagna, brand o cliente.",
    descEn:
      "Single ad account to isolate budgets, history, pixels, and reporting per campaign, brand, or client.",
    specsIt: [
      "Separazione spesa per progetto",
      "Assegnazione rapida nel perimetro",
      "Compatibile con plafond dedicati",
    ],
    specsEn: [
      "Spend isolation per project",
      "Fast assignment within your setup",
      "Works with dedicated card limits",
    ],
  },
];

const SPECS_BLOCKS = [
  {
    titleIt: "Consegna e assegnazione ruoli",
    titleEn: "Delivery & role assignment",
    bodyIt:
      "Dopo l'ordine ricevi credenziali, codici 2FA o istruzioni di assegnazione in base all'asset scelto. Separare amministratori, analisti e media buyer riduce gli errori operativi e impedisce che un singolo cambio di permesso blocchi l'intero team.",
    bodyEn:
      "After ordering, you receive credentials, 2FA codes, or assignment instructions tailored to the asset. Separating admins, analysts, and media buyers reduces operational errors and prevents a single permission change from blocking the whole team.",
  },
  {
    titleIt: "Configurazione iniziale e sicurezza 2FA",
    titleEn: "Initial setup & 2FA security",
    bodyIt:
      "Esegui il primo accesso in un ambiente browser pulito, salva i codici di autenticazione a due fattori (2FA) e verifica il collegamento di dominio, pixel e catalogo prima di avviare il traffico a pagamento.",
    bodyEn:
      "Run first login inside a clean browser environment, store two-factor authentication (2FA) codes safely, and verify domain, pixel, and catalog links before launching paid traffic.",
  },
  {
    titleIt: "Abbinamento carte virtuali e plafond",
    titleEn: "Virtual card pairing & limits",
    bodyIt:
      "Collega ogni account o iniziativa a una carta virtuale dedicata con tetti di spesa chiari: semplifica la riconciliazione contabile, limita l'esposizione su eventuali blocchi di pagamento e rende più prevedibile lo scaling.",
    bodyEn:
      "Pair each account or initiative with a dedicated virtual card with clear spend limits: this simplifies accounting reconciliation, caps payment-issue exposure, and makes scaling more predictable.",
  },
  {
    titleIt: "Checklist pre-campagna e continuità",
    titleEn: "Pre-campaign checklist & continuity",
    bodyIt:
      "Prima di scalare il budget, controlla fuso orario, valuta di fatturazione, intestazione fiscale e backup di accesso. Una struttura ordinata evita cambi improvvisi durante i picchi di spesa.",
    bodyEn:
      "Before scaling spend, verify time zone, billing currency, tax details, and access backups. A clean setup avoids sudden changes during peak traffic.",
  },
];

const FAQS = [
  {
    qIt: "Quando conviene scegliere 1 Ad Account (15 €) rispetto a un Business Manager Verificato (160 €)?",
    qEn: "When should you pick 1 Ad Account (€15) vs. a Verified Business Manager (€160)?",
    aIt: "1 Ad Account è ideale per isolare una singola campagna, un test o un cliente con budget separato; il Business Manager Verificato serve quando devi centralizzare domini, pixel, cataloghi e più account sotto un perimetro aziendale strutturato.",
    aEn: "1 Ad Account fits isolating a single campaign, test, or client budget; a Verified Business Manager fits centralizing domains, pixels, catalogs, and multiple accounts under one structured hub.",
  },
  {
    qIt: "Che differenza c'è tra Profilo Farmato (20 €) e Profilo + BM (30 €)?",
    qEn: "What is the difference between a Farmed Profile (€20) and Profile + BM (€30)?",
    aIt: "Il Profilo Farmato copre la base operativa con 2FA per backup, test o rotazione; Profilo + BM aggiunge l'abbinamento iniziale con Business Manager per gestire asset e permessi in modo più rapido.",
    aEn: "A Farmed Profile covers the 2FA baseline for backup, testing, or rotation; Profile + BM adds initial Business Manager pairing for faster asset and permission management.",
  },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";
  const base = "https://adbinpayfinal.vercel.app";

  return {
    title: isEn
      ? "Facebook Ad Accounts, Verified Business Managers & Farm Profiles | AdBinPay"
      : "Ad Account Facebook, Business Manager Verificati e Profili Farm | AdBinPay",
    description: isEn
      ? "Complete pillar guide and pricing for Profile + BM (€30), Verified Business Manager (€160), Farmed Profile (€20), and 1 Ad Account (€15) with 2FA delivery."
      : "Guida pilastro e prezzi per Profilo + BM (30 €), Business Manager Verificato (160 €), Profilo Farmato (20 €) e 1 Ad Account (15 €) con consegna 2FA.",
    alternates: {
      canonical: `${base}/${isEn ? "en" : "it"}/business-manager`,
      languages: {
        it: `${base}/it/business-manager`,
        en: `${base}/en/business-manager`,
      },
    },
  };
}

export default async function BusinessManagerPage({ params }: PageProps) {
  const { lang } = await params;
  const isEn = lang === "en";
  const prefix = isEn ? "/en" : "/it";
  const buyHref = `${prefix}/virtual-cards`;
  const buyLabel = isEn ? "Buy now" : "Acquista ora";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `https://adbinpayfinal.vercel.app${prefix}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEn ? "Ad Accounts & BM" : "Ad Account e BM",
        item: `https://adbinpayfinal.vercel.app${prefix}/business-manager`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: isEn ? f.qEn : f.qIt,
      acceptedAnswer: {
        "@type": "Answer",
        text: isEn ? f.aEn : f.aIt,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, faqSchema]),
        }}
      />

      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {isEn ? "Pillar Page • Asset & Setup" : "Pagina Pilastro • Asset e Setup"}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {isEn
            ? "Facebook Ad Accounts, Verified Business Managers & Farm Profiles"
            : "Ad Account Facebook, Business Manager Verificati e Profili Farm"}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          {isEn
            ? "Transparent pricing, 2FA delivery standards, and SEO architecture guide for Profile + BM (€30), Verified Business Manager (€160), Farmed Profile (€20), and 1 Ad Account (€15)."
            : "Prezzi trasparenti, standard di consegna con 2FA e guida SEO per Profilo + BM (30 €), Business Manager Verificato (160 €), Profilo Farmato (20 €) e 1 Ad Account (15 €)."}
        </p>

        <nav
          aria-label={isEn ? "Page index" : "Indice pagina"}
          className="mt-6 rounded-xl border bg-muted/30 p-4 text-sm"
        >
          <p className="font-semibold">{isEn ? "Index" : "Indice"}</p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
            <li>
              <a href="#catalogo-asset" className="underline underline-offset-4">
                {isEn ? "1. Catalog & Prices" : "1. Catalogo e Prezzi"}
              </a>
            </li>
            <li>
              <a href="#consegna-setup" className="underline underline-offset-4">
                {isEn ? "2. Delivery & Setup" : "2. Consegna e Setup"}
              </a>
            </li>
            <li>
              <a href="#guida-ad-account" className="underline underline-offset-4">
                {isEn ? "3. Ad Account SEO Guide" : "3. Guida SEO Ad Account"}
              </a>
            </li>
          </ul>
        </nav>

        <div id="catalogo-asset" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border bg-card p-5"
            >
              <div>
                <div className="relative mb-4 flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-xl border bg-slate-900 p-4 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold">
                      {isEn ? item.badgeEn : item.badgeIt}
                    </span>
                    <span className="text-xs font-semibold text-white/80">
                      {isEn ? item.priceEn : item.priceIt}
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-bold tracking-tight">
                      {item.visualCode}
                    </p>
                    <p className="text-xs text-white/75">
                      {isEn ? item.visualSubEn : item.visualSubIt}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  {isEn ? item.categoryEn : item.categoryIt}
                </p>
                <h2 className="mt-1 text-lg font-bold">
                  {isEn ? item.titleEn : item.titleIt}
                </h2>
                <p className="mt-1 text-xl font-bold">
                  {isEn ? item.priceEn : item.priceIt}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {isEn ? item.descEn : item.descIt}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {(isEn ? item.specsEn : item.specsIt).map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  href={buyHref}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background"
                >
                  {buyLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="consegna-setup" className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">
          {isEn
            ? "How handover, 2FA, and configuration work"
            : "Come funzionano consegna, 2FA e configurazione"}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {SPECS_BLOCKS.map((block) => (
            <div key={block.titleIt} className="rounded-xl border p-5">
              <h3 className="font-semibold">
                {isEn ? block.titleEn : block.titleIt}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {isEn ? block.bodyEn : block.bodyIt}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="guida-ad-account" className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">
          {isEn
            ? "Facebook Ad Accounts: search intent, structure, and scaling"
            : "Ad Account Facebook: ricerche, architettura e scalabilità"}
        </h2>
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            {isEn
              ? "Most organic searches for Facebook ad accounts, verified Business Managers, and farmed profiles come from media buyers, e-commerce teams, and agencies trying to eliminate operational bottlenecks. Relying on a single profile or billing method creates fragility when budgets grow or team members rotate."
              : "Gran parte delle ricerche organiche su ad account Facebook, Business Manager verificati e profili farmati nasce da media buyer, team e-commerce e agenzie che vogliono eliminare i colli di bottiglia operativi. Affidarsi a un solo profilo o metodo di pagamento crea fragilità quando i budget crescono o i membri del team cambiano."}
          </p>
          <p>
            {isEn
              ? "A clean pillar architecture separates ownership from execution: a Verified Business Manager (€160) anchors domains, pixels, and catalogs; a Profile + BM bundle (€30) accelerates onboarding; a Farmed Profile (€20) supports backup and 2FA hygiene; and 1 Ad Account (€15) isolates spend per offer or client."
              : "Una struttura pilastro ben progettata separa proprietà ed esecuzione: un Business Manager Verificato (160 €) centralizza domini, pixel e cataloghi; il pacchetto Profilo + BM (30 €) velocizza l'avvio; un Profilo Farmato (20 €) supporta backup e igiene 2FA; 1 Ad Account (15 €) isola la spesa per singola offerta o cliente."}
          </p>
          <p>
            {isEn
              ? "Pairing these assets with dedicated virtual cards and consistent billing limits makes reporting cleaner and reduces friction during multi-market scaling."
              : "Abbinare questi asset a carte virtuali dedicate e a limiti di spesa coerenti rende la reportistica più pulita e riduce gli attriti durante l'espansione su più mercati."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((faq) => (
            <div key={faq.qIt} className="rounded-xl border p-5">
              <h3 className="font-semibold">{isEn ? faq.qEn : faq.qIt}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {isEn ? faq.aEn : faq.aIt}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
