"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"

type NetworkId = "usdt-trc20" | "usdt-erc20" | "btc"

type Network = {
  id: NetworkId
  label: string
  asset: string
  chain: string
  address: string
}

const NETWORKS: Network[] = [
  {
    id: "usdt-trc20",
    label: "USDT TRC-20",
    asset: "USDT",
    chain: "Tron (TRC-20)",
    address: "TXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  },
  {
    id: "usdt-erc20",
    label: "USDT ERC-20",
    asset: "USDT",
    chain: "Ethereum (ERC-20)",
    address: "0x0000000000000000000000000000000000000000",
  },
  {
    id: "btc",
    label: "BTC",
    asset: "BTC",
    chain: "Bitcoin",
    address: "bc1qxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  },
]

const WHATSAPP_URL = "https://wa.me/19453986602"
const TELEGRAM_URL = "https://t.me/Adbinpay"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const COPY = {
  it: {
    title: "Pagamento in crypto",
    subtitle: "Completa il pagamento e invia i dettagli della transazione.",
    item: "Articolo",
    amount: "Importo",
    orderId: "ID ordine",
    copy: "Copia",
    copied: "Copiato",
    email: "Email",
    emailHint: "Riceverai la conferma a questo indirizzo.",
    emailError: "Inserisci un indirizzo email valido.",
    required: "obbligatorio",
    optional: "facoltativo",
    handle: "Handle (Telegram / WhatsApp)",
    handlePlaceholder: "@tuohandle",
    network: "Rete di pagamento",
    address: "Indirizzo di deposito",
    addressWarning: "Invia solo {asset} sulla rete {chain}. Fondi inviati su altre reti andranno persi.",
    txid: "TXID / hash transazione",
    txidPlaceholder: "Incolla l'hash dopo aver inviato il pagamento",
    summary: "Riepilogo",
    copyReceipt: "Copia ricevuta",
    receiptCopied: "Ricevuta copiata",
    receiptBlocked: "Inserisci un'email valida per copiare la ricevuta.",
    pending: "in attesa",
    none: "—",
    support: "Hai bisogno di aiuto?",
    receiptTitle: "RICEVUTA PAGAMENTO CRYPTO",
    date: "Data",
  },
  en: {
    title: "Crypto payment",
    subtitle: "Complete the payment and submit your transaction details.",
    item: "Item",
    amount: "Amount",
    orderId: "Order ID",
    copy: "Copy",
    copied: "Copied",
    email: "Email",
    emailHint: "We will send the confirmation to this address.",
    emailError: "Enter a valid email address.",
    required: "required",
    optional: "optional",
    handle: "Handle (Telegram / WhatsApp)",
    handlePlaceholder: "@yourhandle",
    network: "Payment network",
    address: "Deposit address",
    addressWarning: "Send only {asset} on the {chain} network. Funds sent on other networks will be lost.",
    txid: "TXID / transaction hash",
    txidPlaceholder: "Paste the hash after sending the payment",
    summary: "Summary",
    copyReceipt: "Copy receipt",
    receiptCopied: "Receipt copied",
    receiptBlocked: "Enter a valid email to copy the receipt.",
    pending: "pending",
    none: "—",
    support: "Need help?",
    receiptTitle: "CRYPTO PAYMENT RECEIPT",
    date: "Date",
  },
} as const

function generateOrderId(): string {
  const now = new Date()
  const datePart = [
    now.getFullYear().toString().slice(2),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("")
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  const bytes = new Uint8Array(6)
  crypto.getRandomValues(bytes)
  const randomPart = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")
  return `ORD-${datePart}-${randomPart}`
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the legacy approach
  }
  try {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand("copy")
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

function useCopyFeedback(duration = 1800) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const copy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text)
    if (!ok) return
    setCopiedKey(key)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopiedKey(null), duration)
  }

  return { copiedKey, copy }
}

export type CryptoInvoiceCheckoutProps = {
  isEn?: boolean
  itemName: string
  amountEur: number
}

export default function CryptoInvoiceCheckout({ isEn = false, itemName, amountEur }: CryptoInvoiceCheckoutProps) {
  const t = isEn ? COPY.en : COPY.it
  const locale = isEn ? "en-GB" : "it-IT"
  const uid = useId()

  const [orderId, setOrderId] = useState("")
  const [email, setEmail] = useState("")
  const [emailTouched, setEmailTouched] = useState(false)
  const [handle, setHandle] = useState("")
  const [networkId, setNetworkId] = useState<NetworkId>("usdt-trc20")
  const [txid, setTxid] = useState("")
  const [receiptAttempted, setReceiptAttempted] = useState(false)
  const { copiedKey, copy } = useCopyFeedback()

  useEffect(() => {
    setOrderId(generateOrderId())
  }, [])

  const network = NETWORKS.find((n) => n.id === networkId) ?? NETWORKS[0]
  const trimmedEmail = email.trim()
  const emailValid = EMAIL_PATTERN.test(trimmedEmail)
  const showEmailError = (emailTouched || receiptAttempted) && !emailValid

  const formattedAmount = useMemo(
    () => new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(amountEur),
    [amountEur, locale],
  )

  const receiptText = useMemo(() => {
    const lines = [
      t.receiptTitle,
      "------------------------------",
      `${t.orderId}: ${orderId}`,
      `${t.date}: ${new Date().toLocaleString(locale)}`,
      `${t.item}: ${itemName}`,
      `${t.amount}: ${formattedAmount}`,
      `${t.network}: ${network.label}`,
      `${t.address}: ${network.address}`,
      `${t.txid}: ${txid.trim() || t.pending}`,
      `${t.email}: ${trimmedEmail}`,
      `Handle: ${handle.trim() || t.none}`,
    ]
    return lines.join("\n")
  }, [t, orderId, locale, itemName, formattedAmount, network, txid, trimmedEmail, handle])

  const handleCopyReceipt = () => {
    setReceiptAttempted(true)
    if (!emailValid) {
      document.getElementById(`${uid}-email`)?.focus()
      return
    }
    copy("receipt", receiptText)
  }

  const ids = {
    email: `${uid}-email`,
    emailHelp: `${uid}-email-help`,
    handle: `${uid}-handle`,
    network: `${uid}-network`,
    txid: `${uid}-txid`,
    warning: `${uid}-warning`,
  }

  return (
    <section className="cic" aria-labelledby={`${uid}-title`}>
      <style>{STYLES}</style>

      <header className="cic-header">
        <div>
          <h2 id={`${uid}-title`} className="cic-title">
            {t.title}
          </h2>
          <p className="cic-subtitle">{t.subtitle}</p>
        </div>
        <div className="cic-amount" aria-label={`${t.amount}: ${formattedAmount}`}>
          <span className="cic-amount-label">{itemName}</span>
          <span className="cic-amount-value">{formattedAmount}</span>
        </div>
      </header>

      <div className="cic-order">
        <div className="cic-order-text">
          <span className="cic-label">{t.orderId}</span>
          <code className="cic-mono" aria-live="polite">
            {orderId || "…"}
          </code>
        </div>
        <button
          type="button"
          className="cic-btn cic-btn-ghost"
          onClick={() => copy("order", orderId)}
          disabled={!orderId}
        >
          {copiedKey === "order" ? t.copied : t.copy}
        </button>
      </div>

      <form className="cic-form" noValidate onSubmit={(e) => e.preventDefault()}>
        <div className="cic-field">
          <label htmlFor={ids.email} className="cic-label">
            {t.email} <span className="cic-tag">{t.required}</span>
          </label>
          <input
            id={ids.email}
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            className="cic-input"
            placeholder={isEn ? "name@example.com" : "nome@esempio.com"}
            value={email}
            maxLength={254}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setEmailTouched(true)}
            aria-invalid={showEmailError}
            aria-describedby={ids.emailHelp}
          />
          <p id={ids.emailHelp} className={showEmailError ? "cic-help cic-error" : "cic-help"}>
            {showEmailError ? t.emailError : t.emailHint}
          </p>
        </div>

        <div className="cic-field">
          <label htmlFor={ids.handle} className="cic-label">
            {t.handle} <span className="cic-tag cic-tag-muted">{t.optional}</span>
          </label>
          <input
            id={ids.handle}
            type="text"
            autoComplete="off"
            className="cic-input"
            placeholder={t.handlePlaceholder}
            value={handle}
            maxLength={64}
            onChange={(e) => setHandle(e.target.value)}
          />
        </div>

        <fieldset className="cic-field cic-fieldset">
          <legend className="cic-label">{t.network}</legend>
          <div className="cic-networks">
            {NETWORKS.map((n) => (
              <label key={n.id} className={n.id === networkId ? "cic-network is-active" : "cic-network"}>
                <input
                  type="radio"
                  name={ids.network}
                  value={n.id}
                  checked={n.id === networkId}
                  onChange={() => setNetworkId(n.id)}
                  className="cic-sr-only"
                />
                <span className="cic-network-name">{n.label}</span>
                <span className="cic-network-chain">{n.chain}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="cic-field">
          <span className="cic-label">{t.address}</span>
          <div className="cic-address">
            <code className="cic-mono cic-break">{network.address}</code>
            <button
              type="button"
              className="cic-btn cic-btn-ghost"
              onClick={() => copy("address", network.address)}
              aria-label={`${t.copy} ${t.address} ${network.label}`}
            >
              {copiedKey === "address" ? t.copied : t.copy}
            </button>
          </div>
          <p id={ids.warning} className="cic-help cic-warning">
            {t.addressWarning.replace("{asset}", network.asset).replace("{chain}", network.chain)}
          </p>
        </div>

        <div className="cic-field">
          <label htmlFor={ids.txid} className="cic-label">
            {t.txid}
          </label>
          <input
            id={ids.txid}
            type="text"
            autoComplete="off"
            spellCheck={false}
            className="cic-input cic-mono"
            placeholder={t.txidPlaceholder}
            value={txid}
            maxLength={128}
            onChange={(e) => setTxid(e.target.value.replace(/\s+/g, ""))}
          />
        </div>
      </form>

      <div className="cic-summary" aria-labelledby={`${uid}-summary`}>
        <h3 id={`${uid}-summary`} className="cic-summary-title">
          {t.summary}
        </h3>
        <dl className="cic-dl">
          <SummaryRow label={t.orderId} value={orderId || "…"} mono />
          <SummaryRow label={t.item} value={itemName} />
          <SummaryRow label={t.amount} value={formattedAmount} />
          <SummaryRow label={t.network} value={network.label} />
          <SummaryRow label={t.address} value={network.address} mono />
          <SummaryRow label="TXID" value={txid.trim() || t.pending} mono muted={!txid.trim()} />
          <SummaryRow label={t.email} value={trimmedEmail || t.none} muted={!trimmedEmail} />
          <SummaryRow label="Handle" value={handle.trim() || t.none} muted={!handle.trim()} />
        </dl>
        <button type="button" className="cic-btn cic-btn-primary" onClick={handleCopyReceipt} disabled={!orderId}>
          {copiedKey === "receipt" ? t.receiptCopied : t.copyReceipt}
        </button>
        {receiptAttempted && !emailValid && (
          <p className="cic-help cic-error" role="alert">
            {t.receiptBlocked}
          </p>
        )}
      </div>

      <footer className="cic-footer">
        <span className="cic-help">{t.support}</span>
        <div className="cic-links">
          <a className="cic-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a className="cic-link" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
        </div>
      </footer>
    </section>
  )
}

function SummaryRow({
  label,
  value,
  mono = false,
  muted = false,
}: {
  label: string
  value: string
  mono?: boolean
  muted?: boolean
}) {
  const classes = ["cic-dd", mono ? "cic-mono cic-break" : "", muted ? "cic-muted" : ""].filter(Boolean).join(" ")
  return (
    <div className="cic-row">
      <dt className="cic-dt">{label}</dt>
      <dd className={classes}>{value}</dd>
    </div>
  )
}

const STYLES = `
.cic {
  --cic-bg: #ffffff;
  --cic-surface: #f4f6f8;
  --cic-text: #111827;
  --cic-muted: #5b6472;
  --cic-border: #dde2e8;
  --cic-accent: #0f766e;
  --cic-accent-text: #ffffff;
  --cic-error: #b42318;
  --cic-radius: 12px;
  box-sizing: border-box;
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  background: var(--cic-bg);
  color: var(--cic-text);
  border: 1px solid var(--cic-border);
  border-radius: calc(var(--cic-radius) + 4px);
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 15px;
  line-height: 1.5;
}
.cic *, .cic *::before, .cic *::after { box-sizing: border-box; }
.cic-header { display: flex; flex-direction: column; gap: 16px; }
.cic-title { margin: 0; font-size: 20px; font-weight: 650; letter-spacing: -0.01em; }
.cic-subtitle { margin: 4px 0 0; color: var(--cic-muted); font-size: 14px; text-wrap: pretty; }
.cic-amount {
  display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px;
  padding-bottom: 16px; border-bottom: 1px solid var(--cic-border);
}
.cic-amount-label { font-size: 14px; color: var(--cic-muted); }
.cic-amount-value { font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
.cic-order, .cic-address {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 14px; background: var(--cic-surface); border-radius: var(--cic-radius);
}
.cic-order-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.cic-form { display: flex; flex-direction: column; gap: 18px; }
.cic-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.cic-fieldset { border: 0; padding: 0; margin: 0; }
.cic-label { font-size: 14px; font-weight: 600; padding: 0; }
.cic-tag { font-size: 12px; font-weight: 500; color: var(--cic-accent); }
.cic-tag-muted { color: var(--cic-muted); }
.cic-input {
  width: 100%; padding: 10px 12px; font: inherit; color: var(--cic-text);
  background: var(--cic-bg); border: 1px solid var(--cic-border); border-radius: var(--cic-radius);
  outline: none; transition: border-color .15s, box-shadow .15s;
}
.cic-input::placeholder { color: #8a93a0; }
.cic-input:focus-visible { border-color: var(--cic-accent); box-shadow: 0 0 0 3px rgba(15,118,110,.18); }
.cic-input[aria-invalid="true"] { border-color: var(--cic-error); }
.cic-help { margin: 0; font-size: 14px; color: var(--cic-muted); }
.cic-error { color: var(--cic-error); }
.cic-warning { font-size: 14px; }
.cic-networks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 6px; }
.cic-network {
  position: relative; display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; cursor: pointer;
  border: 1px solid var(--cic-border); border-radius: var(--cic-radius); transition: border-color .15s, background .15s;
}
.cic-network:hover { border-color: #b7c0cb; }
.cic-network.is-active { border-color: var(--cic-accent); background: rgba(15,118,110,.06); box-shadow: inset 0 0 0 1px var(--cic-accent); }
.cic-network:has(input:focus-visible) { outline: 2px solid var(--cic-accent); outline-offset: 2px; }
.cic-network-name { font-weight: 600; font-size: 14px; }
.cic-network-chain { font-size: 12px; color: var(--cic-muted); }
.cic-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; }
.cic-break { word-break: break-all; }
.cic-btn {
  flex-shrink: 0; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
  padding: 8px 14px; border-radius: 10px; border: 1px solid transparent; transition: background .15s, border-color .15s;
}
.cic-btn:disabled { opacity: .5; cursor: not-allowed; }
.cic-btn:focus-visible { outline: 2px solid var(--cic-accent); outline-offset: 2px; }
.cic-btn-ghost { background: var(--cic-bg); color: var(--cic-text); border-color: var(--cic-border); min-width: 84px; }
.cic-btn-ghost:hover:not(:disabled) { border-color: var(--cic-accent); color: var(--cic-accent); }
.cic-btn-primary { width: 100%; padding: 12px 16px; background: var(--cic-accent); color: var(--cic-accent-text); }
.cic-btn-primary:hover:not(:disabled) { background: #0b5f58; }
.cic-summary {
  display: flex; flex-direction: column; gap: 14px; padding: 16px;
  border: 1px dashed var(--cic-border); border-radius: var(--cic-radius); background: var(--cic-surface);
}
.cic-summary-title { margin: 0; font-size: 15px; font-weight: 650; }
.cic-dl { margin: 0; display: flex; flex-direction: column; gap: 8px; }
.cic-row { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 12px; align-items: baseline; }
.cic-dt { font-size: 14px; color: var(--cic-muted); }
.cic-dd { margin: 0; font-size: 14px; text-align: right; }
.cic-muted { color: var(--cic-muted); }
.cic-footer {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  padding-top: 16px; border-top: 1px solid var(--cic-border);
}
.cic-links { display: flex; gap: 8px; }
.cic-link {
  font-size: 14px; font-weight: 600; color: var(--cic-text); text-decoration: none;
  padding: 8px 14px; border: 1px solid var(--cic-border); border-radius: 999px;
}
.cic-link:hover { border-color: var(--cic-accent); color: var(--cic-accent); }
.cic-link:focus-visible { outline: 2px solid var(--cic-accent); outline-offset: 2px; }
.cic-sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}
@media (max-width: 480px) {
  .cic { padding: 18px; }
  .cic-networks { grid-template-columns: 1fr; }
  .cic-row { grid-template-columns: 1fr; gap: 2px; }
  .cic-dd { text-align: left; }
}
`
