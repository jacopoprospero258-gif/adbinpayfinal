import { cn } from '@/lib/utils'

type VirtualCardProps = {
  ariaLabel: string
  country: string
  network: string
  currency: string
  last4: string
  className?: string
  tone?: 'ink' | 'primary'
}

export function VirtualCard({
  ariaLabel,
  country,
  network,
  currency,
  last4,
  className,
  tone = 'ink',
}: VirtualCardProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn(
        'relative flex aspect-[1.586] w-full flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-xl md:p-6',
        tone === 'ink' ? 'bg-ink text-ink-foreground' : 'bg-primary text-primary-foreground',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">BIN {country}</span>
        <span className="font-sans text-sm font-extrabold italic">{network}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-11 grid-cols-3 gap-px overflow-hidden rounded-md bg-accent/70 p-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="rounded-[2px] bg-accent" />
          ))}
        </span>
        <span className="font-mono text-xs opacity-70">3D Secure</span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <span className="font-mono text-base tracking-[0.2em] md:text-lg">
          •••• •••• •••• {last4}
        </span>
        <span className="font-mono text-xs opacity-70">{currency}</span>
      </div>
    </div>
  )
}
