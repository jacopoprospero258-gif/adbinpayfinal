import type { Metadata } from "next";
import Link from "next/link";
import { CryptoInvoiceCheckout } from "@/components/CryptoInvoiceCheckout";

type PageProps = {
  params: Promise<{ lang: string }>;
};

const WA_BASE = "https://wa.me/19453986602";
const TG_URL = "https://t.me/Adbinpay";

const ITEMS = [
  {
    id: "p-bm",
    cat: ["Combo operativa", "Operational combo"],
    title: ["Profilo + Business Manager", "Profile + Business Manager"],
    price: ["30 €", "€30"],
    amountEur: 30,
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
    ],
  },
  {
    id: "bm-ver",
    cat: ["Asset verificato", "Verified asset"],
    title: ["Business Manager Verificato", "Verified Business Manager"],
    price: ["160 €", "€160"],
    amountEur: 160,
    badge: ["VERIFIED", "VERIFIED"],
    theme: "from-emerald-950 via-slate-900 to-teal-950",
    code: "VERIFIED BM",
    sub: ["Struttura con verifica completata", "Structure with completed verification"],
    desc: [
      "Business Manager già verificato per campagne che richiedono maggiore solidità strutturale.",
      "Verified Business Manager for campaigns requiring stronger structural reliability.",
    ],
    specs: [
      ["Verifica aziendale completata", "Completed business verification"],
      ["Pronto per assegnazione asset", "Ready for asset assignment"],
    ],
  },
  {
    id: "p-ver",
    cat: ["Profilo verificato", "Verified profile"],
    title: ["Profilo Verificato (con documento)", "Verified Profile (ID verified)"],
    price: ["50 €", "€50"],
    amountEur: 50,
    badge: ["ID CHECK", "ID CHECK"],
    theme: "from-indigo-950 via-slate-900 to-slate-950",
    code: "ID PROFILE",
    sub: ["Identità verificata e 2FA", "Verified identity and 2FA"],
    desc: [
      "Profilo con verifica documentale completata per chi cerca maggiore continuità operativa.",
      "Profile with completed document verification for higher operational continuity.",
    ],
    specs: [
      ["Controllo identità superato", "Passed identity check"],
      ["Accesso protetto 2FA", "2FA protected access"],
    ],
  },
  {
    id: "p-farm",
    cat: ["Profilo base", "Base profile"],
    title: ["Profilo Farmato", "Farmed Profile"],
    price: ["20 €", "€20"],
    amountEur: 20,
    badge: ["WARMED", "WARMED"],
    theme: "from-zinc-900 via-slate-900 to-neutral-950",
    code: "FARMED",
    sub: ["Cronologia e impostazioni base", "Baseline history and settings"],
    desc: [
      "Profilo preparato con attività di base per test, gestione ruoli o affiancamento.",
      "Profile prepared with baseline activity for testing, role management, or support.",
    ],
    specs: [
      ["Impostazioni iniziali curate", "Curated initial settings"],
      ["Consegna guidata", "Guided delivery"],
    ],
  },
  {
    id: "ad-acc",
    cat: ["Account pubblicitario", "Ad account"],
    title: ["1 Ad Account", "1 Ad Account"],
    price: ["15 €", "€15"],
    amountEur: 15,
    badge: ["ADS READY", "ADS READY"],
    theme: "from-sky-950 via-slate-900 to-slate-950",
    code: "AD ACCOUNT",
    sub: ["Spazio per campagne attive", "Space for active campaigns"],
    desc: [
      "Singolo account pubblicitario da collegare al tuo Business Manager per scalare i flussi.",
      "Single ad account to connect to your Business Manager to scale workflows.",
    ],
    specs: [
      ["Assegnazione rapida", "Fast assignment"],
      ["Supporto dedicato", "Dedicated support"],
    ],
  },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "Business Manager & Profiles | AdBinPay"
      : "Business Manager e Profili | AdBinPay",
    description: isEn
      ? "Fixed-price Business Manager structures, verified profiles, and ad accounts with direct crypto checkout."
      : "Strutture Business Manager, profili verificati e ad account a prezzo fisso con checkout crypto diretto.",
  };
}

export default async function BusinessManagerPage({ params }: PageProps) {
  const { lang } = await params;
  const isEn = lang === "en";
  const defaultItem = ITEMS[0];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {isEn ? "Catalog • Fixed Pricing" : "Catalogo • Prezzi Fissi"}
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              {isEn ? "Business Manager & Profiles" : "Business Manager e Profili"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              {isEn
                ? "Select an asset below or complete a direct crypto invoice with order tracking."
                : "Scegli un asset qui sotto oppure completa un checkout crypto diretto con tracciamento ordine."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href={`/${lang}/rules`}
              className="rounded-lg border border-white/15 px-3 py-2 text-white/80 hover:bg-white/10"
            >
              {isEn ? "Rules" : "Regole"}
            </Link>
            <Link
              href={`/${lang}/about`}
              className="rounded-lg border border-white/15 px-3 py-2 text-white/80 hover:bg-white/10"
            >
              {isEn ? "About" : "Chi siamo"}
            </Link>
            <Link
              href={`/${lang}/guides/ad-accounts-bm-profiles`}
              className="rounded-lg border border-white/15 px-3 py-2 text-white/80 hover:bg-white/10"
            >
              {isEn ? "Guide" : "Guida"}
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => {
            const text = encodeURIComponent(
              isEn
                ? `Hello AdBinPay, I want info on ${item.title[1]} (${item.price[1]}).`
                : `Ciao AdBinPay, vorrei info su ${item.title[0]} (${item.price[0]}).`
            );
            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br ${item.theme} p-6`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold">
                      {isEn ? item.badge[1] : item.badge[0]}
                    </span>
                    <span className="text-lg font-bold text-emerald-300">
                      {isEn ? item.price[1] : item.price[0]}
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-white/60">
                    {isEn ? item.cat[1] : item.cat[0]}
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    {isEn ? item.title[1] : item.title[0]}
                  </h2>
                  <p className="mt-2 text-sm text-white/75">
                    {isEn ? item.desc[1] : item.desc[0]}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-white/80">
                    {item.specs.map((spec) => (
                      <li key={spec[0]}>• {isEn ? spec[1] : spec[0]}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={`${WA_BASE}?text=${text}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-emerald-500 px-3 py-2 text-center text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={TG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-sky-500 px-3 py-2 text-center text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    Telegram
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="checkout-crypto" className="mx-auto max-w-4xl px-4 pb-16">
        <CryptoInvoiceCheckout
          isEn={isEn}
          itemName={isEn ? defaultItem.title[1] : defaultItem.title[0]}
          amountEur={defaultItem.amountEur}
        />
      </section>
    </main>
  );
}
