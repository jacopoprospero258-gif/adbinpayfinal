"use client";

import { useMemo, useState } from "react";

type NetworkKey = "usdt-trc20" | "usdt-erc20" | "btc";

type Props = {
  isEn?: boolean;
  itemName: string;
  amountEur: number;
};

const WALLETS: Record<
  NetworkKey,
  { label: string; address: string; etaIt: string; etaEn: string }
> = {
  "usdt-trc20": {
    label: "USDT (TRC-20)",
    address: "DA_INSERIRE_DOPO_TRC20",
    etaIt: "Conferma tipica: 1–3 min",
    etaEn: "Typical confirmation: 1–3 min",
  },
  "usdt-erc20": {
    label: "USDT (ERC-20)",
    address: "DA_INSERIRE_DOPO_ERC20",
    etaIt: "Conferma tipica: 2–5 min",
    etaEn: "Typical confirmation: 2–5 min",
  },
  btc: {
    label: "Bitcoin (BTC)",
    address: "DA_INSERIRE_DOPO_BTC",
    etaIt: "Conferma tipica: 10–30 min",
    etaEn: "Typical confirmation: 10–30 min",
  },
};

const WA_BASE = "https://wa.me/19453986602";
const TG_URL = "https://t.me/Adbinpay";

function makeOrderId(amountEur: number) {
  const rnd = Math.floor(1000 + Math.random() * 9000);
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `ABP-${stamp}-${amountEur}-${rnd}`;
}

export function CryptoInvoiceCheckout({
  isEn = false,
  itemName,
  amountEur,
}: Props) {
  const [network, setNetwork] = useState<NetworkKey>("usdt-trc20");
  const [orderId, setOrderId] = useState<string>(() => makeOrderId(amountEur));
  const [deliveryEmail, setDeliveryEmail] = useState("");
  const [contactHandle, setContactHandle] = useState("");
  const [txHash, setTxHash] = useState("");
  const [copiedField, setCopiedField] = useState<
    "addr" | "order" | "receipt" | null
  >(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const current = WALLETS[network];
  const isPlaceholder = current.address.startsWith("DA_INSERIRE_DOPO_");

  const receiptText = useMemo(() => {
    return [
      `Order ID: ${orderId}`,
      `Status: PENDING_REVIEW`,
      `Item: ${itemName}`,
      `Amount: ${isEn ? `€${amountEur}` : `${amountEur} €`}`,
      `Network: ${current.label}`,
      `Delivery Email: ${deliveryEmail || "-"}`,
      `Contact: ${contactHandle || "-"}`,
      `TXID / Hash: ${txHash || "pending"}`,
    ].join(" | ");
  }, [
    orderId,
    itemName,
    amountEur,
    isEn,
    current.label,
    deliveryEmail,
    contactHandle,
    txHash,
  ]);

  const copyText = async (
    value: string,
    field: "addr" | "order" | "receipt"
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const validateBeforeConfirm = () => {
    const trimmed = deliveryEmail.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setErrorMsg(
        isEn
          ? "Enter a valid delivery email so we can track and send your order."
          : "Inserisci un'email valida dove ricevere l'ordine e il tracciamento."
      );
      return false;
    }
    setErrorMsg("");
    setSubmitted(true);
    return true;
  };

  const encodedMessage = encodeURIComponent(
    isEn
      ? `Hello AdBinPay, please track my order:\n${receiptText.replace(/ \| /g, "\n")}`
      : `Ciao AdBinPay, ecco il riepilogo per tracciare l'ordine:\n${receiptText.replace(/ \| /g, "\n")}`
  );

  const openChannel = (url: string) => {
    if (!validateBeforeConfirm()) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 text-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              {submitted
                ? isEn
                  ? "Tracked • Awaiting check"
                  : "Tracciato • In verifica"
                : isEn
                  ? "Direct Crypto Invoice"
                  : "Checkout Crypto Diretto"}
            </span>
            <button
              type="button"
              onClick={() => copyText(orderId, "order")}
              className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/90 hover:bg-white/15"
            >
              {orderId} ·{" "}
              {copiedField === "order"
                ? isEn
                  ? "Copied"
                  : "Copiato"
                : isEn
                  ? "Copy ID"
                  : "Copia ID"}
            </button>
          </div>
          <h3 className="mt-2 text-xl font-bold">{itemName}</h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-white/60">
            {isEn ? "Fixed total" : "Totale fisso"}
          </p>
          <p className="text-2xl font-bold">
            {isEn ? `€${amountEur}` : `${amountEur} €`}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-white/75">
            {isEn
              ? "1. Delivery email (required)"
              : "1. Email di consegna (obbligatoria)"}
          </label>
          <input
            type="email"
            required
            value={deliveryEmail}
            onChange={(e) => setDeliveryEmail(e.target.value)}
            placeholder="nome@dominio.com"
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/75">
            {isEn
              ? "Telegram / WhatsApp handle (optional)"
              : "Handle Telegram / WhatsApp (opzionale)"}
          </label>
          <input
            type="text"
            value={contactHandle}
            onChange={(e) => setContactHandle(e.target.value)}
            placeholder="@username"
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <p className="text-xs font-medium text-white/75">
          {isEn ? "2. Select network" : "2. Seleziona la rete"}
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {(Object.keys(WALLETS) as NetworkKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setNetwork(key);
                setCopiedField(null);
              }}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                network === key
                  ? "border-emerald-400 bg-emerald-500/15 text-emerald-300"
                  : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              {WALLETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-white/70">
          <span>{isEn ? "3. Deposit address" : "3. Indirizzo di invio"}</span>
          <span>{isEn ? current.etaEn : current.etaIt}</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <code className="break-all text-xs text-white">{current.address}</code>
          <button
            type="button"
            onClick={() => copyText(current.address, "addr")}
            className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-slate-950"
          >
            {copiedField === "addr"
              ? isEn
                ? "Copied"
                : "Copiato"
              : isEn
                ? "Copy"
                : "Copia"}
          </button>
        </div>
        {isPlaceholder && (
          <p className="mt-2 text-[11px] text-amber-300">
            {isEn
              ? "Draft mode: replace wallet addresses before accepting live transfers."
              : "Modalità bozza: inserisci i wallet reali prima di accettare pagamenti."}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label className="block text-xs font-medium text-white/75">
          {isEn
            ? "4. TXID / Transaction Hash (for tracking)"
            : "4. TXID / Hash transazione (per tracciamento)"}
        </label>
        <input
          type="text"
          value={txHash}
          onChange={(e) => setTxHash(e.target.value)}
          placeholder={
            isEn
              ? "Paste transaction hash..."
              : "Incolla l'hash della transazione..."
          }
          className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p className="mt-3 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {errorMsg}
        </p>
      )}

      <p className="mt-3 text-xs text-amber-300/90">
        {isEn
          ? "Send only on the selected network. Keep your Order ID and email matching what you send in chat."
          : "Invia solo sulla rete selezionata. Tieni Numero d'Ordine ed email identici a quelli inviati in chat."}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => openChannel(`${WA_BASE}?text=${encodedMessage}`)}
          className="inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
        >
          {isEn ? "Confirm via WhatsApp" : "Conferma su WhatsApp Business"}
        </button>
        <button
          type="button"
          onClick={() => openChannel(`${TG_URL}?text=${encodedMessage}`)}
          className="inline-flex flex-1 items-center justify-center rounded-lg bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400"
        >
          Telegram @Adbinpay
        </button>
      </div>

      {submitted && (
        <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-950/30 p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold text-emerald-300">
              {isEn
                ? "Order summary ready for tracking"
                : "Riepilogo ordine pronto per il tracciamento"}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => copyText(receiptText, "receipt")}
                className="rounded bg-white/15 px-2.5 py-1 font-medium text-white hover:bg-white/20"
              >
                {copiedField === "receipt"
                  ? isEn
                    ? "Copied"
                    : "Copiato"
                  : isEn
                    ? "Copy receipt"
                    : "Copia ricevuta"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderId(makeOrderId(amountEur));
                  setSubmitted(false);
                  setTxHash("");
                }}
                className="rounded bg-white/10 px-2.5 py-1 font-medium text-white/80 hover:bg-white/15"
              >
                {isEn ? "New order" : "Nuovo ordine"}
              </button>
            </div>
          </div>
          <p className="mt-2 break-all font-mono text-white/85">{receiptText}</p>
        </div>
      )}
    </div>
  );
}
