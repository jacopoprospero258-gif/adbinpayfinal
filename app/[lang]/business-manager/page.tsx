import type { Metadata } from "next";
import Link from "next/link";

type PageProps = { params: Promise<{ lang: string }> };

const WA = "https://wa.me/19453986602?text=Ciao%20AdBinPay%2C%20info%20BM%20e%20Ad%20Account.";
const TG = "https://t.me/Adbinpay";

const ITEMS = [
  { id: "p-bm", cat: ["Combo", "Combo"], title: ["Profilo + Business Manager", "Profile + Business Manager"], price: ["30 €", "€30"], badge: ["2FA + BM", "2FA + BM"], code: "PROFILE + BM", sub: "Role & Asset Pairing", desc: ["Profilo configurato con BM per pagine, pixel e ruoli.", "Configured profile with BM for pages, pixels, and roles."], specs: [["2FA attiva", "2FA enabled"], ["Setup rapido", "Fast setup"], ["Carte virtuali", "Virtual cards"]] },
  { id: "bm-v", cat: ["Aziendale", "Business"], title: ["Business Manager Verificato", "Verified Business Manager"], price: ["160 €", "€160"], badge: ["Verificato", "Verified"], code: "VERIFIED BM", sub: "Multi-Account Hub", desc: ["Struttura verificata per domini, pixel, cataloghi e team.", "Verified hub for domains, pixels, catalogs, and teams."], specs: [["Verifica OK", "Verified"], ["Ruoli separati", "Clean roles"], ["Multi-account", "Multi-account"]] },
  { id: "farm", cat: ["Profili", "Profiles"], title: ["Profilo Farmato", "Farmed Profile"], price: ["20 €", "€20"], badge: ["2FA attiva", "2FA enabled"], code: "FARMED ID", sub: "Clean History", desc: ["Profilo con 2FA e storico ordinato per backup o test.", "Profile with 2FA and clean history for backup or tests."], specs: [["Credenziali + 2FA", "Login + 2FA"], ["Base ordinata", "Clean base"], ["Primo accesso", "First login"]] },
  { id: "slot", cat: ["Slot", "Slot"], title: ["1 Ad Account", "1 Ad Account"], price: ["15 €", "€15"], badge: ["Slot singolo", "Single slot"], code: "1 AD ACCOUNT", sub: "Isolated Spend", desc: ["Account singolo per isolare budget, pixel e campagne.", "Single account to isolate budgets, pixels, and campaigns."], specs: [["Budget isolato", "Isolated spend"], ["Scalabile 1-5+", "1-5+ slots"], ["Plafond dedicati", "Card limits"]] },
];

const FAQS = [
  { q: ["1 Ad Account (15 €) o BM Verificato (160 €)?", "1 Ad Account (€15) or Verified BM (€160)?"], a: ["Aggiungere 1, 2, 3, 4, 5+ Ad Account distribuisce spesa e aiuta a tenere in vita e stabile il BM; il BM Verificato centralizza domini, pixel e team.", "Adding 1, 2, 3, 4, 5+ Ad Accounts spreads spend and keeps the BM alive; Verified BM centralizes domains, pixels, and teams."] },
  { q: ["Profilo Farmato (20 €) o Profilo + BM (30 €)?", "Farmed Profile (€20) or Profile + BM (€30)?"], a: ["Il Profilo Farmato dà 2FA e backup; Profilo + BM aggiunge l'abbinamento iniziale col BM.", "Farmed Profile gives 2FA and backup; Profile + BM adds initial BM pairing."] },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const en = lang === "en";
  const base = "https://adbinpayfinal.vercel.app";
  return {
    title: en ? "Facebook Ad Accounts & Verified BM | AdBinPay" : "Ad Account Facebook & BM Verificati | AdBinPay",
    description: en ? "Profile + BM (€30), Verified BM (€160), Farmed Profile (€20), 1 Ad Account (€15)." : "Profilo + BM (30 €), BM Verificato (160 €), Profilo Farmato (20 €), 1 Ad Account (15 €).",
    alternates: { canonical: `${base}/${en ? "en" : "it"}/business-manager`, languages: { it: `${base}/it/business-manager`, en: `${base}/en/business-manager` } },
  };
}

export default async function BusinessManagerPage({ params }: PageProps) {
  const { lang } = await params;
  const i = lang === "en" ? 1 : 0;
  const buy = `${i ? "/en" : "/it"}/virtual-cards`;
  const schema = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `https://adbinpayfinal.vercel.app${i ? "/en" : "/it"}` }, { "@type": "ListItem", position: 2, name: "BM", item: `https://adbinpayfinal.vercel.app${i ? "/en" : "/it"}/business-manager` }] }, { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q[i], acceptedAnswer: { "@type": "Answer", text: f.a[i] } })) }];

  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="mx-auto max-w-6xl px-4 pt-12 pb-8">
      <h1 className="text-3xl font-bold">{i ? "Facebook Ad Accounts & Business Managers" : "Ad Account Facebook e Business Manager"}</h1>
      <nav className="mt-5 flex flex-wrap gap-5 rounded-xl border bg-muted/30 p-4 text-sm">
        <a href="#catalogo-asset" className="underline">{i ? "1. Catalog" : "1. Catalogo e Prezzi"}</a>
        <a href="#consegna-setup" className="underline">{i ? "2. Delivery & 2FA" : "2. Consegna e Setup"}</a>
        <a href="#guida-ad-account" className="underline">{i ? "3. Ad Accounts Guide" : "3. Guida sugli Ad Account"}</a>
      </nav>
      <div id="catalogo-asset" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((it) => (
          <article key={it.id} className="flex flex-col justify-between rounded-2xl border bg-card p-5">
            <div>
              <div className="mb-4 flex aspect-[4/3] flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
                <div className="flex justify-between text-xs"><span>{it.badge[i]}</span><span>{it.price[i]}</span></div>
                <div><p className="font-bold">{it.code}</p><p className="text-xs text-white/75">{it.sub}</p></div>
              </div>
              <p className="text-xs text-muted-foreground">{it.cat[i]}</p>
              <h2 className="mt-1 text-lg font-bold">{it.title[i]}</h2>
              <p className="mt-1 text-xl font-bold">{it.price[i]}</p>
              <p className="mt-2 text-sm text-muted-foreground">{it.desc[i]}</p>
              <ul className="mt-3 space-y-1 text-sm">{it.specs[i].map((s) => <li key={s}>• {s}</li>)}</ul>
            </div>
            <Link href={buy} className="mt-5 inline-flex w-full justify-center rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background">{i ? "Buy now" : "Acquista ora"}</Link>
          </article>
        ))}
      </div>
    </section>
    <section id="consegna-setup" className="mx-auto max-w-6xl px-4 py-8 grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border p-5"><h2 className="font-semibold">{i ? "Delivery & 2FA" : "Consegna, 2FA e ruoli"}</h2><p className="mt-2 text-sm text-muted-foreground">{i ? "Credenziali, 2FA e carte virtuali dedicate." : "Credenziali, codici 2FA, ruoli e carte virtuali."}</p></div>
      <div className="rounded-xl border p-5"><h2 className="font-semibold">{i ? "First login" : "Configurazione iniziale"}</h2><p className="mt-2 text-sm text-muted-foreground">{i ? "Browser pulito, pixel/domini e backup." : "Browser pulito, verifica pixel/domini e plafond."}</p></div>
    </section>
    <section id="guida-ad-account" className="mx-auto max-w-6xl px-4 py-8 space-y-5">
      <h2 className="text-2xl font-bold">{i ? "Ad Accounts: multi-slot continuity" : "Ad Account Facebook: slot multipli e continuità"}</h2>
      <p className="text-sm text-muted-foreground">{i ? "Adding 1, 2, 3, 4, 5+ Ad Accounts spreads spend and helps keep the BM alive." : "Aggiungere 1, 2, 3, 4, 5+ Ad Account distribuisce spesa e test, aiutando a tenere in vita e stabile il Business Manager."}</p>
      <div className="grid gap-4 md:grid-cols-2">{FAQS.map((f) => <div key={f.q[0]} className="rounded-xl border p-5"><h3 className="font-semibold">{f.q[i]}</h3><p className="mt-2 text-sm text-muted-foreground">{f.a[i]}</p></div>)}</div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white">
        <p className="text-sm">{i ? "Direct support on WhatsApp Business or Telegram." : "Supporto diretto su WhatsApp Business (+1 945 398-6602) o Telegram (@Adbinpay)."}</p>
        <div className="flex gap-3">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950">WhatsApp Business</a>
          <a href={TG} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950">Telegram @Adbinpay</a>
        </div>
      </div>
    </section>
  </>);
}
