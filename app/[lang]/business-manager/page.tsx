import type { Metadata } from "next";
import Link from "next/link";

type PageProps = { params: Promise<{ lang: string }> };

const WA =
  "https://wa.me/19453986602?text=Ciao%20AdBinPay%2C%20vorrei%20info%20su%20Ad%20Account%20e%20Business%20Manager.";
const TG = "https://t.me/Adbinpay";

const ITEMS = [
  {
    id: "p-bm",
    cat: ["Combo", "Combo"],
    title: ["Profilo + Business Manager", "Profile + Business Manager"],
    price: ["30 €", "€30"],
    badge: ["2FA + BM", "2FA + BM"],
    code: "PROFILE + BM",
    sub: "Role & Asset Pairing",
    desc: [
      "Profilo configurato con BM per gestire pagine, pixel e ruoli operativi.",
      "Configured profile with BM for pages, pixels, and team roles.",
    ],
    specs: [
      ["2FA attiva", "2FA enabled"],
      ["Setup rapido", "Fast setup"],
      ["Carte virtuali", "Virtual cards"],
    ],
  },
  {
    id: "bm-v",
    cat: ["Aziendale", "Business"],
    title: ["Business Manager Verificato", "Verified Business Manager"],
    price: ["160 €", "€160"],
    badge: ["Verificato", "Verified"],
    code: "VERIFIED BM",
    sub: "Multi-Account Hub",
    desc: [
      "Struttura verificata per centralizzare domini, pixel, cataloghi e permessi.",
      "Verified hub to centralize domains, pixels, catalogs, and roles.",
    ],
    specs: [
      ["Verifica OK", "Verified"],
      ["Ruoli separati", "Clean roles"],
      ["Multi-account", "Multi-account"],
    ],
  },
  {
    id: "farm",
    cat: ["Profili", "Profiles"],
    title: ["Profilo Farmato", "Farmed Profile"],
    price: ["20 €", "€20"],
    badge: ["2FA attiva", "2FA enabled"],
    code: "FARMED ID",
    sub: "Clean History",
    desc: [
      "Profilo con 2FA e storico ordinato per backup, test o rotazione.",
      "Profile with 2FA and clean history for backup, tests, or rotation.",
    ],
    specs: [
      ["Credenziali + 2FA", "Login + 2FA"],
      ["Base ordinata", "Clean base"],
      ["Primo accesso", "First login"],
    ],
  },
  {
    id: "slot",
    cat: ["Slot", "Slot"],
    title: ["1 Ad Account", "1 Ad Account"],
    price: ["15 €", "€15"],
    badge: ["Slot singolo", "Single slot"],
    code: "1 AD ACCOUNT",
    sub: "Isolated Spend",
    desc: [
      "Account singolo per isolare budget, campagne, pixel e reportistica.",
      "Single account to isolate budgets, campaigns, pixels, and reports.",
    ],
    specs: [
      ["Budget isolato", "Isolated spend"],
      ["Scalabile 1-5+", "1-5+ slots"],
      ["Plafond dedicati", "Card limits"],
    ],
  },
];

const FAQS = [
  {
    q: [
      "Quando scegliere 1 Ad Account (15 €) o un BM Verificato (160 €)?",
      "When to pick 1 Ad Account (€15) vs. Verified BM (€160)?",
    ],
    a: [
      "Aggiungere 1, 2, 3, 4, 5+ Ad Account distribuisce spesa e test aiutando a tenere in vita e stabile il BM; il BM Verificato centralizza domini, pixel e team.",
      "Adding 1, 2, 3, 4, 5+ Ad Accounts spreads spend and tests to help keep the BM alive; Verified BM centralizes domains, pixels, and teams.",
    ],
  },
  {
    q: [
      "Che differenza c'è tra Profilo Farmato (20 €) e Profilo + BM (30 €)?",
      "Difference between Farmed Profile (€20) and Profile + BM (€30)?",
    ],
    a: [
      "Il Profilo Farmato offre base 2FA e backup; Profilo + BM aggiunge l'abbinamento iniziale col Business Manager per partire più velocemente.",
      "Farmed Profile covers 2FA baseline and backup; Profile + BM adds initial BM pairing for faster setup.",
    ],
  },
  {
    q: [
      "Esistono garanzie assolute contro i blocchi di piattaforma?",
      "Are there absolute guarantees against platform restrictions?",
    ],
    a: [
      "No: nessuna agenzia o fornitore serio può promettere immunità totale. Riduci i rischi con 2FA, browser puliti, carte dedicate e rispetto delle policy.",
      "No: no serious provider can promise total immunity. Reduce risk with 2FA, clean browsers, dedicated cards, and policy compliance.",
    ],
  },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const en = lang === "en";
  const base = "https://adbinpayfinal.vercel.app";
  return {
    title: en
      ? "Facebook Ad Accounts, Verified BM & Farm Profiles | AdBinPay"
      : "Ad Account Facebook, BM Verificati e Profili Farm | AdBinPay",
    description: en
      ? "Guides and fixed pricing for Profile + BM (€30), Verified BM (€160), Farmed Profile (€20), and 1 Ad Account (€15)."
      : "Guide e prezzi fissi per Profilo + BM (30 €), BM Verificato (160 €), Profilo Farmato (20 €) e 1 Ad Account (15 €).",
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
        { "@type": "ListItem", position: 2, name: "BM", item: `https://adbinpayfinal.vercel.app${i ? "/en" : "/it"}/business-manager` },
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
        <h1 className="text-3xl font-bold">
          {i ? "Facebook Ad Accounts, Business Managers & Profiles" : "Ad Account Facebook, Business Manager e Profili"}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          {i
            ? "Pillar page with fixed asset pricing, 2FA handover standards, and practical guides for ad accounts, business managers, and profiles."
            : "Pagina pilastro con prezzi fissi, standard di consegna con 2FA e guide pratiche su ad account, business manager e profili."}
        </p>

        <nav className="mt-5 rounded-xl border bg-muted/30 p-4 text-sm">
          <div className="flex flex-wrap gap-5">
            <a href="#catalogo-asset" className="underline">
              {i ? "1. Catalog & Prices" : "1. Catalogo e Prezzi"}
            </a>
            <a href="#consegna-setup" className="underline">
              {i ? "2. Delivery & Setup" : "2. Consegna e Setup"}
            </a>
            <a href="#guida-ad-account" className="underline">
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

        <div id="catalogo-asset" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it) => (
            <article key={it.id} className="flex flex-col justify-between rounded-2xl border bg-card p-5">
              <div>
                <div className="mb-4 flex aspect-[4/3] flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
                  <div className="flex justify-between text-xs">
                    <span>{it.badge[i]}</span>
                    <span>{it.price[i]}</span>
                  </div>
                  <div>
                    <p className="font-bold">{it.code}</p>
                    <p className="text-xs text-white/75">{it.sub}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{it.cat[i]}</p>
                <h2 className="mt-1 text-lg font-bold">{it.title[i]}</h2>
                <p className="mt-1 text-xl font-bold">{it.price[i]}</p>
                <p className="mt-2 text-sm text-muted-foreground">{it.desc[i]}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {it.specs[i].map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
              <Link href={buy} className="mt-5 inline-flex w-full justify-center rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background">
                {i ? "Buy now" : "Acquista ora"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="consegna-setup" className="mx-auto max-w-6xl px-4 py-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border p-5">
          <h2 className="font-semibold">{i ? "Delivery & 2FA" : "Consegna, 2FA e ruoli"}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {i ? "Credentials, 2FA backup codes, and clear role separation between admins and buyers." : "Credenziali, codici 2FA e separazione netta tra amministratori e media buyer."}
          </p>
        </div>
        <div className="rounded-xl border p-5">
          <h2 className="font-semibold">{i ? "First login & hygiene" : "Primo accesso e sicurezza"}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {i ? "Use a clean browser profile, verify domains/pixels, and avoid sudden IP/device jumps." : "Usa un profilo browser pulito, verifica domini e pixel ed evita cambi improvvisi di ambiente."}
          </p>
        </div>
        <div className="rounded-xl border p-5">
          <h2 className="font-semibold">{i ? "Virtual cards & limits" : "Carte virtuali e plafond"}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {i ? "Pair dedicated cards with spend caps to isolate billing friction and simplify accounting." : "Abbina carte dedicate con tetti di spesa per isolare eventuali blocchi di pagamento."}
          </p>
        </div>
      </section>

      <section id="guida-ad-account" className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">{i ? "Ad Accounts Guide" : "Guida sugli Ad Account"}</h2>
          <p className="text-sm text-muted-foreground">
            {i
              ? "Adding 1, 2, 3, 4, 5 or more Ad Accounts spreads spend, creative testing, and client budgets across separate slots—helping keep the Business Manager alive and balanced instead of overloading one account."
              : "Aggiungere 1, 2, 3, 4, 5 o più Ad Account distribuisce spesa, test creativi e budget clienti su slot separati, aiutando a tenere in vita e più equilibrato il Business Manager rispetto a caricare tutto su un solo account."}
          </p>
        </div>

        <div id="guida-bm" className="space-y-2 rounded-xl border p-5">
          <h3 className="text-lg font-bold">{i ? "Business Manager Guide" : "Guida ai Business Manager"}</h3>
          <p className="text-sm text-muted-foreground">
            {i
              ? "A Verified Business Manager (€160) is the right anchor when you manage domains, pixels, catalogs, and multiple team members. Always keep backup admins and audit permissions before scaling."
              : "Un Business Manager Verificato (160 €) è il perno giusto quando gestisci domini, pixel, cataloghi e più operatori. Mantieni sempre amministratori di backup e controlla i permessi prima di scalare."}
          </p>
        </div>

        <div id="guida-profili" className="space-y-2 rounded-xl border p-5">
          <h3 className="text-lg font-bold">{i ? "Facebook Profiles Guide" : "Guida ai Profili Facebook"}</h3>
          <p className="text-sm text-muted-foreground">
            {i
              ? "Farmed Profiles (€20) and Profile + BM combos (€30) cover operational continuity, not magic immunity. Keep 2FA active, align billing currency with your cards, and follow ad policies to protect client trust."
              : "I Profili Farmati (20 €) e le combo Profilo + BM (30 €) servono alla continuità operativa, non a promettere immunità. Tieni attiva la 2FA, allinea valuta e carte virtuali e rispetta le policy."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {FAQS.map((f) => (
            <div key={f.q[0]} className="rounded-xl border p-5">
              <h3 className="font-semibold">{f.q[i]}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.a[i]}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white">
          <p className="text-sm">
            {i
              ? "Direct support on WhatsApp Business (+1 945 398-6602) or Telegram (@Adbinpay)."
              : "Supporto diretto su WhatsApp Business (+1 945 398-6602) o Telegram (@Adbinpay)."}
          </p>
          <div className="flex gap-3">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950">
              WhatsApp Business
            </a>
            <a href={TG} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950">
              Telegram @Adbinpay
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
