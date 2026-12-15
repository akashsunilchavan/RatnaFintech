import { useState } from 'react'
import { lenders, type Lender } from '../data/content'

function initials(name: string) {
  return name
    .replace(/[^A-Za-z& ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function LenderTile({ lender }: { lender: Lender }) {
  const [failed, setFailed] = useState(false)
  const showLogo = lender.logo && !failed
  const showName = !showLogo || lender.symbolOnly

  return (
    <div className="mx-2.5 flex h-20 w-56 shrink-0 items-center justify-center gap-3 rounded-xl border border-navy-100 bg-white px-4 shadow-sm transition hover:border-gold hover:shadow-md">
      {showLogo ? (
        <img
          src={`/banks/${lender.slug}.svg`}
          alt={showName ? '' : lender.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className={lender.symbolOnly ? 'h-12 w-12 shrink-0 object-contain' : 'max-h-12 w-full object-contain'}
        />
      ) : (
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-gold">
          {initials(lender.name)}
        </span>
      )}
      {showName && <span className="min-w-0 text-sm font-bold leading-tight text-navy">{lender.name}</span>}
    </div>
  )
}

function Row({ items, className }: { items: Lender[]; className: string }) {
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex w-max hover:[animation-play-state:paused] ${className}`}>
        {doubled.map((l, i) => (
          <LenderTile key={`${l.slug}-${i}`} lender={l} />
        ))}
      </div>
    </div>
  )
}

export default function Lenders() {
  const banks = lenders.filter((l) => l.type === 'Bank')
  const nbfcs = lenders.filter((l) => l.type === 'NBFC')
  return (
    <section id="lenders" className="scroll-mt-20 bg-navy-100/50 py-20">
      <div className="mx-auto mb-10 max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">50+ banks and 30+ NBFCs, one point of contact</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-navy/70">
          We compare offers across leading lenders so you do not have to.
        </p>
      </div>
      <div className="space-y-5">
        <Row items={banks} className="animate-marquee" />
        <Row items={nbfcs} className="animate-marquee-slow" />
      </div>
    </section>
  )
}
