import { getDictionary } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'
import { BIN_CATALOG, PRICING, formatEuro } from '@/lib/site'
import { OrderButton } from './blocks'

export function BinCatalog({ locale, limit }: { locale: Locale; limit?: number }) {
  const { binCatalog: t, common, countries } = getDictionary(locale)
  const items = limit ? BIN_CATALOG.slice(0, limit) : BIN_CATALOG

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((bin) => {
        const country = countries[bin.countryCode]
        return (
          <li
            key={bin.code}
            id={bin.code.toLowerCase()}
            className="flex scroll-mt-28 flex-col gap-5 rounded-xl border bg-card p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold">
                  BIN {country} · {bin.network}
                </h3>
                <p className="text-sm text-muted-foreground">{bin.type}</p>
              </div>
              <span className="rounded-md bg-ink px-2 py-1 font-mono text-xs text-ink-foreground">
                {bin.code}
              </span>
            </div>

            <dl className="grid grid-cols-3 gap-3 font-mono text-sm">
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">BIN</dt>
                <dd>{bin.binMask}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">{t.currency}</dt>
                <dd>{bin.currency}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">3DS</dt>
                <dd>{bin.secure3d ? common.yes : common.no}</dd>
              </div>
            </dl>

            <ul className="flex flex-wrap gap-2" aria-label={t.bestForLabel}>
              {(t.bestFor[bin.code] ?? []).map((use) => (
                <li key={use} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                  {use}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t pt-5">
              <p className="text-sm text-muted-foreground">
                <span className="text-lg font-extrabold text-foreground">
                  {formatEuro(PRICING.issuance, locale)}
                </span>{' '}
                {t.issuance} · {t.topUp} {PRICING.feePercent}%
              </p>
              <OrderButton
                locale={locale}
                label={common.buy}
                subject={t.orderSubject(bin.code, country, bin.network)}
                className="h-10"
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
