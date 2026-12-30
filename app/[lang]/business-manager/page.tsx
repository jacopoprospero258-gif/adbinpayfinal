import type { Metadata } from "next";
import Link from "next/link";
import { CryptoInvoiceCheckout } from "@/components/CryptoInvoiceCheckout";

type PageProps = { params: Promise<{ lang: string }> };

const WA =
  "https://wa.me/19453986602?text=Ciao%20AdBinPay%2C%20vorrei%20info%20su%20Asset%2C%20Profili%20e%20Business%20Manager.";
const TG = "https://t.me/Adbinpay";

const ITEMS = [
  {
    id: "p-bm",
    cat: ["Combo operativa", "Operational combo"],
    title: ["Profilo + Business Manager", "Profile + Business Manager"],
    price: ["30 €", "€30"],
    badge: ["2FA + BM", "2FA + BM"],
    theme: "from-slate-900 via-slate-800 to-indigo-950",
    code: "PROFILE + BM",
    sub: ["Pagine, pixel e ruoli pronti", "Pages, pixels & roles ready"],
    desc: [
      "Abbinamento tra profilo configurato e Business Manager per avviare la gestione di pagine, pixel e ruoli senza perdere tempo.",
      "Pairing of a configured profile and Business Manager to manage pages, pixels, and roles without losing time.",
    ],
    specs: [
      ["Profilo con 2FA attiva", "Profile with active 2FA"],
      ["Collegamento iniziale con BM", "Initial BM pairing"],
      ["Compatibile con carte virtuali", "Ready for virtual cards"],
    ],
  },
  {
    id: "bm-v",
    cat: ["Asset aziendale", "Business asset"],
    title: ["Business Manager Verificato", "Verified Business Manager"],
    price: ["160 €", "€160"],
    badge: ["Verifica OK", "Verified"],
    theme: "from-zinc-950 via-slate-900 to-blue-950",
    code: "VERIFIED BM",
    sub: ["Hub domini, pixel e team", "Domains, pixels & team hub"],
    desc: [
      "Struttura aziendale verificata per centralizzare domini, pixel, cataloghi e assegnazioni multi-account con separazione chiara.",
      "Verified business hub to centralize domains, pixels, catalogs, and multi-account assignments cleanly.",
    ],
    specs: [
      ["Verifica aziendale completata", "Business verification done"],
      ["Ruoli e permessi separati", "Separated roles & access"],
      ["Ideale per team e agenzie", "Built for teams & agencies"],
    ],
  },
  {
    id: "prof-ver",
    cat: ["Identità & controllo", "Identity & check"],
    title: ["Profilo Verificato (con documento)", "Verified Profile (with document)"],
    price: ["50 €", "€50"],
    badge: ["Doc + 2FA", "Doc + 2FA"],
    theme: "from-neutral-900 via-stone-800 to-emerald-950",
    code: "VERIFIED ID",
    sub: ["Documentazione & 2FA", "Document check & 2FA"],
    desc: [
      "Profilo con verifica documentale e autenticazione 2FA, pensato per chi richiede un livello di controllo superiore in fase di setup.",
      "Profile with document verification and 2FA for teams needing stricter baseline checks during setup.",
    ],
    specs: [
      ["Verifica documentale inclusa", "Document verification included"],
      ["Codici 2FA e istruzioni", "2FA codes & handover notes"],
      ["Supporto al primo accesso", "First-login guidance"],
    ],
  },
  {
    id: "farm",
    cat: ["Profili Ads", "Ad Profiles"],
    title: ["Profilo Farmato", "Farmed Profile"],
    price: ["20 €", "€20"],
    badge: ["2FA attiva", "2FA enabled"],
    theme: "from-slate-900 via-neutral-900 to-cyan-950",
    code: "FARMED ID",
    sub: ["Storico ordinato & backup", "Clean history & backup"],
    desc: [
      "Profilo con foto coerente, 2FA attiva e cronologia ordinata per test, backup operativi o rotazione controllata.",
      "Profile with consistent photo, active 2FA, and clean history for testing, backup, or rotation.",
    ],
    specs: [
      ["Credenziali e 2FA incluse", "Credentials & 2FA included"],
      ["Identità visiva coerente", "Consistent profile setup"],
      ["Adatto a backup e test", "Suited for backup & testing"],
    ],
  },
  {
    id: "slot",
    cat: ["Espansione slot", "Slot scaling"],
    title: ["1 Ad Account", "1 Ad Account"],
    price: ["15 €", "€15"],
    badge: ["Slot singolo", "Single slot"],
    theme: "from-slate-950 via-slate-900 to-amber-950",
    code: "1 AD ACCOUNT",
    sub: ["Isolamento spesa 1–5+ slot", "Spend isolation 1–5+ slots"],
    desc: [
      "Account pubblicitario singolo per isolare budget, storico, pixel e reportistica di una specifica campagna o cliente.",
      "Single ad account to isolate budget, history, pixels, and reporting for a campaign or client.",
    ],
    specs: [
      ["Budget isolato per progetto", "Isolated spend per project"],
      ["Scalabile su 1, 2, 3, 4, 5+ slot", "Scalable across 1–5+ slots"],
      ["Plafond dedicati su carta", "Dedicated card spend caps"],
    ],
  },
];

const FAQS = [
  {
    q: [
      "Quando scegliere 1 Ad Account (15 €) rispetto a un BM Verificato (160 €)?",
      "When should you choose 1 Ad Account (€15) over a Verified BM (€160)?",
    ],
    a: [
      "Usa 1, 2, 3, 4, 5+ Ad Account quando hai già un perimetro attivo e vuoi distribuire spesa e test (aiutando a tenere in vita e più equilibrato il BM); scegli il BM Verificato per centralizzare domini, pixel e team.",
      "Use 1, 2, 3, 4, 5+ Ad Accounts when you already have an active hub and want to spread spend and testing (helping keep the BM alive and balanced); pick a Verified BM to centralize domains, pixels, and teams.",
    ],
  },
  {
    q: [
      "Che differenza c'è tra Profilo Farmato (20 €) e Profilo Verificato (50 €)?",
      "What is the difference between a Farmed Profile (€20) and a Verified Profile (€50)?",
    ],
    a: [
      "Il Profilo Farmato copre la base 2FA per test e backup; il Profilo Verificato (con documento) aggiunge il riscontro documentale per contesti più esigenti.",
      "A Farmed Profile covers the 2FA baseline for testing and backup; a Verified Profile (with document) adds document verification for stricter setups.",
    ],
  },
  {
    q: [
      "Ci sono garanzie assolute contro i blocchi di piattaforma?",
      "Are there absolute guarantees against platform restrictions?",
    ],
    a: [
      "No: nessuna struttura può promettere immunità totale. Riduci i rischi con 2FA, browser puliti, carte virtuali con plafond e rispetto delle policy.",
      "No: no setup can promise total immunity. Reduce risk with 2FA, clean browsers, capped virtual cards, and policy compliance.",
    ],
  },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const en = lang === "en";
  const base = "https://adbinpayfinal.vercel.app";
  return {
    title: en
      ? "Facebook Ad Accounts, Verified BM & Verified Profiles | AdBinPay"
      : "Ad Account Facebook, BM Verificati e Profili Verificati | AdBinPay",
    description: en
      ? "Fixed pricing and guides for Profile + BM (€30), Verified BM (€160), Verified Profile (€50), Farmed Profile (€20), and 1 Ad Account (€15)."
      : "Prezzi fissi e guide per Profilo + BM (30 €), BM Verificato (160 €), Profilo Verificato (50 €), Profilo Farmato (20 €) e 1 Ad Account (15 €).",
    alternates: {
      canonical: `${base}/${en ? "en" : "it"}/business-manager`,
      languages: {
        it: `${base}/it/business-manager`,
        en: `${base}/en/business-manager`,
      },
    },
  };
}

export default async function BusinessManagerPage({ params }: PageProps) {
  const { lang } = await params;
  const i = lang === "en" ? 1 : 0;
  const buy = `${i ? "/en" : "/it"}/virtual-cards`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `https://adbinpayfinal.vercel.app${i ? "/en" : "/it"}` },
        { "@type": "ListItem", position: 2, name: i ? "Ad Accounts & BM" : "Ad Account e BM", item: `https://adbinpayfinal.vercel.app${i ? "/en" : "/it"}/business-manager` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q[i],
        acceptedAnswer: { "@type": "Answer", text: f.a[i] },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {i ? "Pillar Page • Assets, Verification & Setup" : "Pagina Pilastro • Asset, Verifica e Setup"}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {i
            ? "Facebook Ad Accounts, Business Managers & Verified Profiles"
            : "Ad Account Facebook, Business Manager e Profili Verificati"}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {i
            ? "Fixed pricing, 2FA delivery standards, document-verified options, and practical guides for scaling media buying without relying on a single fragile slot."
            : "Prezzi fissi, standard di consegna con 2FA, opzioni con verifica documentale e guide pratiche per scalare il media buying senza dipendere da un solo slot."}
        </p>

        <nav className="mt-6 rounded-xl border bg-muted/30 p-4 text-sm">
          <div className="flex flex-wrap gap-5 font-medium">
            <a href="#catalogo-asset" className="underline underline-offset-4">
              {i ? "1. Catalog & Prices" : "1. Catalogo e Prezzi"}
            </a>
            <a href="#consegna-setup" className="underline underline-offset-4">
              {i ? "2. Delivery & 2FA" : "2. Consegna e 2FA"}
            </a>
            <a href="#guida-ad-account" className="underline underline-offset-4">
              {i ? "3. Guides (Ad Accounts, BM, Profiles)" : "3. Guide (Ad Account, BM, Profili)"}
            </a>
          </div>
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <a href="#guida-ad-account" className="hover:underline">
              {i ? "• Ad Accounts Guide" : "• Guida sugli Ad Account"}
            </a>
            <a href="#guida-bm" className="hover:underline">
              {i ? "• Business Manager Guide" : "• Guida ai Business Manager"}
            </a>
            <a href="#guida-profili" className="hover:underline">
              {i ? "• Facebook Profiles Guide" : "• Guida ai Profili Facebook"}
            </a>
          </div>
        </nav>

        <div id="catalogo-asset" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it) => (
            <article key={it.id} className="flex flex-col justify-between rounded-2xl border bg-card p-5">
              <div>
                <div className={`mb-4 flex aspect-[16/10] flex-col justify-between rounded-xl bg-gradient-to-br ${it.theme} p-4 text-white`}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md bg-white/15 px-2.5 py-1 font-semibold">{it.badge[i]}</span>
                    <span className="rounded-md bg-black/30 px-2.5 py-1 font-semibold">{it.price[i]}</span>
                  </div>
                  <div className="border-t border-white/15 pt-3">
                    <p className="text-lg font-bold tracking-tight">{it.code}</p>
                    <p className="text-xs text-white/80">{it.sub[i]}</p>
                  </div>
                </div>
                <p className="text-xs font-medium text-muted-foreground">{it.cat[i]}</p>
                <h2 className="mt-1 text-lg font-bold">{it.title[i]}</h2>
                <p className="mt-1 text-2xl font-bold">{it.price[i]}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{it.desc[i]}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {it.specs[i].map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
              <Link
                href={buy}
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background"
              >
                {i ? "Buy now" : "Acquista ora"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="consegna-setup" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold tracking-tight">
          {i ? "Delivery, 2FA & operational hygiene" : "Consegna, 2FA e igiene operativa"}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border p-5">
            <h3 className="font-semibold">{i ? "Handover & roles" : "Consegna e ruoli"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {i
                ? "You receive credentials, 2FA codes, or role assignments. Separating admins, analysts, and media buyers prevents single-point mistakes."
                : "Ricevi credenziali, codici 2FA o assegnazioni di ruolo. Separare amministratori, analisti e media buyer riduce gli errori."}
            </p>
          </div>
          <div className="rounded-xl border p-5">
            <h3 className="font-semibold">{i ? "First login & environment" : "Primo accesso e ambiente"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {i
                ? "Use a clean browser profile, verify domains and pixels before scaling, and avoid abrupt IP or device changes."
                : "Usa un profilo browser pulito, verifica domini e pixel prima di scalare ed evita cambi improvvisi di dispositivo o rete."}
            </p>
          </div>
          <div className="rounded-xl border p-5">
            <h3 className="font-semibold">{i ? "Virtual cards & caps" : "Carte virtuali e plafond"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {i
                ? "Pair each initiative with dedicated virtual cards and clear spend limits to isolate billing issues and simplify reconciliation."
                : "Abbina ogni iniziativa a carte virtuali dedicate con tetti di spesa chiari per isolare i blocchi di pagamento."}
            </p>
          </div>
        </div>
      </section>

      <section id="guida-ad-account" className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div className="space-y-3 rounded-2xl border p-6">
          <h2 className="text-2xl font-bold tracking-tight">
            {i ? "Ad Accounts Guide" : "Guida sugli Ad Account"}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {i
              ? "In media buying, adding 1, 2, 3, 4, 5 or more Ad Accounts improves continuity. Distributing budgets, creative tests, and client campaigns across multiple slots helps keep the Business Manager alive and balanced instead of overloading one account."
              : "Nel media buying, affiancare 1, 2, 3, 4, 5 o più Ad Account migliora la continuità. Distribuire budget, test creativi e campagne su più slot aiuta a tenere in vita e più equilibrato il Business Manager rispetto a caricare tutto su un solo account."}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {i
              ? "Pair single slots (€15) with clear naming, spend caps, and scheduled pauses so underperforming sets do not drag down reporting."
              : "Abbina i singoli slot (15 €) a nomenclature chiare, tetti di spesa e pause programmate così i test non sporcano la reportistica."}
          </p>
        </div>

        <div id="guida-bm" className="space-y-3 rounded-2xl border p-6">
          <h2 className="text-xl font-bold tracking-tight">
            {i ? "Business Manager Guide" : "Guida ai Business Manager"}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {i
              ? "A Verified Business Manager (€160) works best as the central anchor for domains, pixels, catalogs, and team governance. Keep backup admins active and review permissions whenever staff changes."
              : "Un Business Manager Verificato (160 €) funziona al meglio come perno centrale per domini, pixel, cataloghi e ruoli. Mantieni amministratori di backup e rivedi i permessi a ogni cambio nel team."}
          </p>
        </div>

        <div id="guida-profili" className="space-y-3 rounded-2xl border p-6">
          <h2 className="text-xl font-bold tracking-tight">
            {i ? "Facebook Profiles Guide" : "Guida ai Profili Facebook"}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {i
              ? "Farmed Profiles (€20), Verified Profiles with document (€50), and Profile + BM combos (€30) support structured operations—not magic immunity. Keep 2FA enabled, align billing currencies, and follow ad policies to protect client trust."
              : "Profili Farmati (20 €), Profili Verificati con documento (50 €) e combo Profilo + BM (30 €) servono a un setup ordinato, non a promettere immunità. Mantieni la 2FA attiva, allinea valute e carte e rispetta le policy."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {FAQS.map((f) => (
            <div key={f.q[0]} className="rounded-xl border p-5">
              <h3 className="font-semibold">{f.q[i]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a[i]}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white">
          <div>
            <h3 className="text-lg font-bold">
              {i ? "Direct onboarding & availability" : "Supporto diretto e disponibilità"}
            </h3>
            <p className="text-sm text-white/80">
              {i
                ? "Message us on WhatsApp Business (+1 945 398-6602) or Telegram (@Adbinpay)."
                : "Scrivici su WhatsApp Business (+1 945 398-6602) o Telegram (@Adbinpay)."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              WhatsApp Business
            </a>
            <a
              href={TG}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              Telegram @Adbinpay
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
