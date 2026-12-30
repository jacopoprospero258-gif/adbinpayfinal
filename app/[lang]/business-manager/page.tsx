import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Business Manager, Profili e Setup Farm | AdBinPay",
  description:
    "Acquista Business Manager verificati, profili pronti all'uso e strutture farm per le tue campagne pubblicitarie. Setup chiaro, ruoli separati e pagamenti in crypto.",
  alternates: {
    canonical: "https://adbinpay.com/it/business-manager",
    languages: {
      it: "https://adbinpay.com/it/business-manager",
      en: "https://adbinpay.com/en/business-manager",
    },
  },
};

const solutions = [
  {
    id: "bm-standard",
    name: "Business Manager Verificato",
    price: "Su richiesta",
    description:
      "Struttura aziendale già verificata e pronta per gestire pagine, pixel e account pubblicitari con separazione chiara dei ruoli.",
    features: [
      "Verifica aziendale completata",
      "Condivisione sicura degli asset",
      "Pronto per il collegamento di carte virtuali",
    ],
    ctaLabel: "Richiedi BM",
    href: "/it/checkout?item=bm-standard",
  },
  {
    id: "profili-ads",
    name: "Profili Ads Pronti all'Uso",
    price: "Su richiesta",
    description:
      "Profili configurati con igiene operativa di base, 2FA attiva e storico pulito per ridurre gli imprevisti in fase di gestione.",
    features: [
      "Accesso protetto con 2FA",
      "Configurazione iniziale ordinata",
      "Adatti come backup o gestione team",
    ],
    ctaLabel: "Vai al checkout",
    href: "/it/checkout?item=profili-ads",
  },
  {
    id: "setup-farm",
    name: "Struttura Farm / Multi-Account",
    price: "Personalizzato",
    description:
      "Pacchetto completo per agenzie e media buyer che hanno bisogno di scalare con account, profili e metodi di pagamento separati.",
    features: [
      "Architettura multi-asset scalabile",
      "Integrazione con BIN e carte dedicate",
      "Supporto dedicato in fase di consegna",
    ],
    ctaLabel: "Configura setup",
    href: "/it/checkout?item=setup-farm",
  },
];

export default function BusinessManagerPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 md:py-16">
      <section className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Business Manager, Profili e Strutture Farm per le tue campagne
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          Scegli asset pubblicitari organizzati, con ruoli separati e pronti da
          collegare alle tue carte virtuali. Ordine diretto sul sito, senza
          passare da email o Outlook.
        </p>
      </section>

      <section
        aria-label="Soluzioni disponibili"
        className="grid gap-6 md:grid-cols-3"
      >
        {solutions.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-xl border p-6"
          >
            <div>
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {item.price}
              </p>
              <p className="mt-3 text-sm leading-relaxed">{item.description}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {item.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
            </div>

            <Link
              href={item.href}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition hover:opacity-90"
            >
              {item.ctaLabel}
            </Link>
          </article>
        ))}
      </section>

      <section className="mt-16 border-t pt-10">
        <h2 className="text-2xl font-semibold">
          Come funziona la consegna e la configurazione
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed md:text-base">
          <li>
            <strong>1. Selezione del pacchetto:</strong> scegli il Business
            Manager, i profili o la struttura farm più adatta al tuo volume.
          </li>
          <li>
            <strong>2. Conferma e pagamento in crypto:</strong> completi la
            richiesta direttamente nel checkout interno del sito.
          </li>
          <li>
            <strong>3. Trasferimento guidato:</strong> ricevi le istruzioni per
            prendere il controllo degli asset in sicurezza.
          </li>
        </ol>
      </section>
    </main>
  );
}
