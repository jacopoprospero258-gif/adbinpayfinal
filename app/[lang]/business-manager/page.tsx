import Link from "next/link";
import { CtaBand, SectionHeading } from "@/components/site/blocks";
import { JsonLd } from "@/components/site/json-ld";
import { getDictionary } from "@/lib/dictionaries";
import { localePath } from "@/lib/i18n";
import { resolveLocale, type LangParams } from "@/lib/page-locale";
import { buildMetadata, organizationSchema } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const isEn = locale === "en";

  return buildMetadata({
    locale,
    title: isEn
      ? "Facebook Ad Accounts, Verified Business Managers & Farm Profiles | AdBinPay"
      : "Ad Account Facebook, Business Manager Verificati e Profili Farm | AdBinPay",
    description: isEn
      ? "Compare Profile + BM (€30), Verified Business Manager (€160), Farmed Profile (€20), and 1 Ad Account (€15) with clear delivery, 2FA setup, and SEO guide."
      : "Confronta Profilo + BM (30 €), Business Manager Verificato (160 €), Profilo Farmato (20 €) e 1 Ad Account (15 €) con consegna, 2FA e guida SEO.",
    path: "/business-manager",
  });
}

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
    image: "/images/assets/profile-bm.jpg",
    altIt: "Profilo pubblicitario abbinato a Business Manager",
    altEn: "Ad profile paired with Business Manager",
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
    image: "/images/assets/bm-verified.jpg",
    altIt: "Business Manager verificato per gestione multi-account",
    altEn: "Verified Business Manager for multi-account operations",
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
    image: "/images/assets/ad-profile.jpg",
    altIt: "Profilo farmato con foto profilo e igiene operativa",
    altEn: "Farmed profile with photo and operational hygiene",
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
    image: "/images/assets/ad-account.jpg",
    altIt: "Singolo ad account per separare budget e campagne",
    altEn: "Single ad account to separate budgets and campaigns",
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
      "Dopo l'ordine ricevi credenziali, codici 2FA o istruzioni di assegnazione in base all'asset scelto, così eviti sovrapposizioni tra amministratori e media buyer.",
    bodyEn:
      "After ordering, you receive credentials, 2FA codes, or assignment instructions tailored to the asset, avoiding admin vs. media buyer overlaps.",
  },
  {
    titleIt: "Configurazione iniziale e sicurezza",
    titleEn: "Initial setup & security",
    bodyIt:
      "Verifica il primo login in un ambiente browser pulito, conferma la 2FA e collega domini, pixel e carte virtuali con limiti di spesa coerenti.",
    bodyEn:
      "Verify first login inside a clean browser environment, confirm 2FA, and connect domains, pixels, and virtual cards with matching limits.",
  },
];

export default async function BusinessManagerPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { home } = getDictionary(locale);
  const isEn = locale === "en";

  const buyLabel = isEn ? "Buy now" : "Acquista ora";
  // Punta a una rotta esistente per evitare 404 finché non colleghi il checkout dedicato
  const buyHref = localePath(locale, "/virtual-cards");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: https://adbinpayfinal.vercel.app${localePath(locale, "")},
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEn ? "Ad Accounts & BM" : "Ad Account e BM",
        item: https://adbinpayfinal.vercel.app${localePath(locale, "/business-manager")},
      },
    ],
  };

  return (
    <>
      <JsonLd data={[organizationSchema(locale), breadcrumbSchema]} />

      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {isEn ? "Asset & Setup" : "Asset e Setup"}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {isEn
            ? "Facebook Ad Accounts, Verified Business Managers & Farm Profiles"
            : "Ad Account Facebook, Business Manager Verificati e Profili Farm"}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          {isEn
            ? "Transparent pricing and structured handover for Profile + BM (€30), Verified Business Manager (€160), Farmed Profile (€20), and 1 Ad Account (€15)."
            : "Prezzi chiari e consegna strutturata per Profilo + BM (30 €), Business Manager Verificato (160 €), Profilo Farmato (20 €) e 1 Ad Account (15 €)."}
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
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-background/90 px-2.5 py-1 text-xs font-semibold">
                    {isEn ? item.badgeEn : item.badgeIt}
                  </span>
                  <img
                    src={item.image}
                    alt={isEn ? item.altEn : item.altIt}
                    className="h-full w-full object-cover"
                  />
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
        <SectionHeading
          eyebrow={isEn ? "Delivery & Setup" : "Consegna e configurazione"}
          title={
            isEn
              ? "How handover, 2FA, and configuration work"
              : "Come funzionano consegna, 2FA e configurazione"
          }
        />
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

      <section id="guida-ad-account" className="mx-auto max-w-6xl px-4 py-10 space-y-4">
        <SectionHeading
          eyebrow="SEO"
          title={
            isEn
              ? "Facebook Ad Accounts: search intent, structure, and scaling"
              : "Ad Account Facebook: cosa cerca chi li usa e come strutturarli"
          }
        />
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            {isEn
              ? "Searches for Facebook ad accounts, verified Business Managers, and farmed profiles usually come from media buyers and agencies trying to separate risk, billing, and team permissions. A single 1 Ad Account slot works well for isolating one offer or client budget, while a Verified Business Manager centralizes domains, pixels, and long-term governance."
              : "Le ricerche su ad account Facebook, Business Manager verificati e profili farmati nascono quasi sempre dall'esigenza di separare rischi, pagamenti e permessi del team. Un singolo Ad Account (15 €) è utile per isolare una campagna o un cliente, mentre un Business Manager verificato (160 €) centralizza domini, pixel e governance nel lungo periodo."}
          </p>
          <p>
            {isEn
              ? "Pairing a Farmed Profile (€20) or a Profile + BM combo (€30) with disciplined 2FA hygiene and dedicated virtual cards helps keep campaign continuity predictable without relying on a single point of failure."
              : "Abbinare un Profilo Farmato (20 €) o un pacchetto Profilo + BM (30 €) a una gestione ordinata della 2FA e a carte virtuali dedicate aiuta a mantenere continuità sulle campagne senza dipendere da un solo punto di rottura."}
          </p>
        </div>
      </section>

      <CtaBand locale={locale} {...home.cta} />
    </>
  );
}
