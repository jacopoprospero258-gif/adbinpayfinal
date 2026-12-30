"use client";

import { useId, useMemo, useState, type FormEvent } from "react";

export type CryptoAsset = {
  symbol: string;
  name: string;
  address: string;
};

export type CryptoNetwork = {
  id: string;
  label: string;
  assets: CryptoAsset[];
};

export type CryptoInvoiceCheckoutProps = {
  lang?: string;
  networks?: CryptoNetwork[];
  defaultAmount?: number;
  minAmount?: number;
  currency?: string;
  contactEmail?: string;
  contactUrl?: string;
  contactLabel?: string;
  className?: string;
};

const DEFAULT_NETWORKS: CryptoNetwork[] = [
  {
    id: "tron",
    label: "TRON (TRC20)",
    assets: [
      {
        symbol: "USDT",
        name: "Tether USD",
        address: process.env.NEXT_PUBLIC_CRYPTO_ADDRESS_TRC20 ?? "",
      },
    ],
  },
  {
    id: "ethereum",
    label: "Ethereum (ERC20)",
    assets: [
      {
        symbol: "USDT",
        name: "Tether USD",
        address: process.env.NEXT_PUBLIC_CRYPTO_ADDRESS_ERC20 ?? "",
      },
      {
        symbol: "USDC",
        name: "USD Coin",
        address: process.env.NEXT_PUBLIC_CRYPTO_ADDRESS_ERC20 ?? "",
      },
      {
        symbol: "ETH",
        name: "Ether",
        address: process.env.NEXT_PUBLIC_CRYPTO_ADDRESS_ERC20 ?? "",
      },
    ],
  },
  {
    id: "bsc",
    label: "BNB Smart Chain (BEP20)",
    assets: [
      {
        symbol: "USDT",
        name: "Tether USD",
        address: process.env.NEXT_PUBLIC_CRYPTO_ADDRESS_BEP20 ?? "",
      },
    ],
  },
  {
    id: "bitcoin",
    label: "Bitcoin",
    assets: [
      {
        symbol: "BTC",
        name: "Bitcoin",
        address: process.env.NEXT_PUBLIC_CRYPTO_ADDRESS_BTC ?? "",
      },
    ],
  },
];

const DICTIONARY = {
  it: {
    title: "Pagamento in crypto",
    subtitle: "Scegli rete e asset, invia l'importo all'indirizzo indicato e conferma con la tua email.",
    network: "Rete",
    asset: "Asset",
    amount: "Importo",
    address: "Indirizzo di pagamento",
    copy: "Copia indirizzo",
    copied: "Copiato!",
    copyFailed: "Copia non riuscita",
    notConfigured: "Indirizzo non configurato per questa rete.",
    warning: "Invia solo {asset} sulla rete {network}. Fondi inviati su reti diverse andranno persi.",
    email: "La tua email",
    emailPlaceholder: "nome@azienda.com",
    emailInvalid: "Inserisci un'email valida.",
    amountInvalid: "Inserisci un importo valido (minimo {min} {currency}).",
    confirm: "Ho pagato, invia conferma",
    contact: "Hai bisogno di aiuto?",
    contactCta: "Contattaci",
    reference: "Riferimento",
  },
  en: {
    title: "Crypto payment",
    subtitle: "Pick a network and asset, send the amount to the address below and confirm with your email.",
    network: "Network",
    asset: "Asset",
    amount: "Amount",
    address: "Payment address",
    copy: "Copy address",
    copied: "Copied!",
    copyFailed: "Copy failed",
    notConfigured: "No address configured for this network.",
    warning: "Only send {asset} on the {network} network. Funds sent on other networks will be lost.",
    email: "Your email",
    emailPlaceholder: "name@company.com",
    emailInvalid: "Enter a valid email address.",
    amountInvalid: "Enter a valid amount (minimum {min} {currency}).",
    confirm: "I've paid, send confirmation",
    contact: "Need help?",
    contactCta: "Contact us",
    reference: "Reference",
  },
} as const;

type Dictionary = (typeof DICTIONARY)[keyof typeof DICTIONARY];

function getDictionary(lang?: string): Dictionary {
  return lang && lang in DICTIONARY ? DICTIONARY[lang as keyof typeof DICTIONARY] : DICTIONARY.en;
}

function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!ok) throw new Error("copy failed");
}

export function CryptoInvoiceCheckout({
  lang = "en",
  networks = DEFAULT_NETWORKS,
  defaultAmount = 100,
  minAmount = 1,
  currency = "USD",
  contactEmail = "support@example.com",
  contactUrl,
  contactLabel,
  className = "",
}: CryptoInvoiceCheckoutProps) {
  const t = getDictionary(lang);
  const fieldId = useId();

  const safeNetworks = networks.length > 0 ? networks : DEFAULT_NETWORKS;
  const [networkId, setNetworkId] = useState(safeNetworks[0].id);
  const network = safeNetworks.find((n) => n.id === networkId) ?? safeNetworks[0];

  const [assetSymbol, setAssetSymbol] = useState(network.assets[0]?.symbol ?? "");
  const asset = network.assets.find((a) => a.symbol === assetSymbol) ?? network.assets[0];

  const [amount, setAmount] = useState(String(defaultAmount));
  const [email, setEmail] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [submitted, setSubmitted] = useState(false);

  const [reference] = useState(() => `INV-${Date.now().toString(36).toUpperCase()}`);

  const amountNumber = Number(amount);
  const amountValid = Number.isFinite(amountNumber) && amountNumber >= minAmount;
  const emailValid = EMAIL_PATTERN.test(email.trim());
  const address = asset?.address ?? "";

  const mailtoHref = useMemo(() => {
    const subject = `${t.reference} ${reference} - ${asset?.symbol ?? ""} ${network.label}`;
    const body = [
      `${t.reference}: ${reference}`,
      `${t.network}: ${network.label}`,
      `${t.asset}: ${asset?.symbol ?? ""}`,
      `${t.amount}: ${amount} ${currency}`,
      `${t.address}: ${address}`,
      `${t.email}: ${email.trim()}`,
    ].join("\n");
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [t, reference, asset, network.label, amount, currency, address, email, contactEmail]);

  function handleNetworkChange(id: string) {
    const next = safeNetworks.find((n) => n.id === id) ?? safeNetworks[0];
    setNetworkId(next.id);
    setAssetSymbol(next.assets[0]?.symbol ?? "");
    setCopyState("idle");
  }

  async function handleCopy() {
    if (!address) return;
    try {
      await copyText(address);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    window.setTimeout(() => setCopyState("idle"), 2000);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!amountValid || !emailValid || !address) return;
    window.location.href = mailtoHref;
  }

  return (
    <section
      aria-labelledby={`${fieldId}-title`}
      className={`mx-auto flex w-full max-w-lg flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground ${className}`}
    >
      <header className="flex flex-col gap-1">
        <h2 id={`${fieldId}-title`} className="text-xl font-semibold text-balance">
          {t.title}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{t.subtitle}</p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">{t.network}</legend>
          <div className="flex flex-wrap gap-2">
            {safeNetworks.map((n) => (
              <button
                key={n.id}
                type="button"
                aria-pressed={n.id === network.id}
                onClick={() => handleNetworkChange(n.id)}
                className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                  n.id === network.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:bg-muted"
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">{t.asset}</legend>
          <div className="flex flex-wrap gap-2">
            {network.assets.map((a) => (
              <button
                key={a.symbol}
                type="button"
                aria-pressed={a.symbol === asset?.symbol}
                onClick={() => {
                  setAssetSymbol(a.symbol);
                  setCopyState("idle");
                }}
                className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                  a.symbol === asset?.symbol
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:bg-muted"
                }`}
              >
                <span className="font-medium">{a.symbol}</span>
                <span className="sr-only"> {a.name}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${fieldId}-amount`} className="text-sm font-medium">
            {t.amount} ({currency})
          </label>
          <input
            id={`${fieldId}-amount`}
            type="number"
            inputMode="decimal"
            min={minAmount}
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            aria-invalid={submitted && !amountValid}
            aria-describedby={submitted && !amountValid ? `${fieldId}-amount-error` : undefined}
            className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
          />
          {submitted && !amountValid ? (
            <p id={`${fieldId}-amount-error`} className="text-sm text-destructive">
              {format(t.amountInvalid, { min: minAmount, currency })}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <span id={`${fieldId}-address-label`} className="text-sm font-medium">
            {t.address}
          </span>
          {address ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <code
                aria-labelledby={`${fieldId}-address-label`}
                className="flex-1 break-all rounded-md bg-muted px-3 py-2 font-mono text-sm"
              >
                {address}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                {copyState === "copied" ? t.copied : copyState === "error" ? t.copyFailed : t.copy}
              </button>
            </div>
          ) : (
            <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">{t.notConfigured}</p>
          )}
          <p role="status" aria-live="polite" className="sr-only">
            {copyState === "copied" ? t.copied : copyState === "error" ? t.copyFailed : ""}
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {format(t.warning, { asset: asset?.symbol ?? "", network: network.label })}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${fieldId}-email`} className="text-sm font-medium">
            {t.email}
          </label>
          <input
            id={`${fieldId}-email`}
            type="email"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={submitted && !emailValid}
            aria-describedby={submitted && !emailValid ? `${fieldId}-email-error` : undefined}
            className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
          />
          {submitted && !emailValid ? (
            <p id={`${fieldId}-email-error`} className="text-sm text-destructive">
              {t.emailInvalid}
            </p>
          ) : null}
        </div>

        <p className="text-xs text-muted-foreground">
          {t.reference}: <span className="font-mono">{reference}</span>
        </p>

        <button
          type="submit"
          disabled={!address}
          className="rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t.confirm}
        </button>
      </form>

      <footer className="flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
        <span className="text-muted-foreground">{t.contact}</span>
        <a
          href={contactUrl ?? `mailto:${contactEmail}`}
          target={contactUrl ? "_blank" : undefined}
          rel={contactUrl ? "noopener noreferrer" : undefined}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {contactLabel ?? t.contactCta}
        </a>
      </footer>
    </section>
  );
}

export default CryptoInvoiceCheckout;
