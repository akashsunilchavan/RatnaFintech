import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import type { Offer } from '../data/site'

interface OfferCardProps {
  offer: Offer
  onNavigate?: () => void
}

export default function OfferCard({ offer, onNavigate }: OfferCardProps) {
  const to = `/apply?loan=${offer.loan}`
  if (offer.image) {
    return (
      <Link to={to} onClick={onNavigate} className="block overflow-hidden rounded-2xl shadow-xl">
        <img src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
      </Link>
    )
  }
  return (
    <div className="flex h-full flex-col rounded-2xl bg-navy p-6 text-white shadow-xl">
      <img src="/logo-light.png" alt="Ratna Fintech" className="h-8 w-fit" />
      <h3 className="mt-6 text-2xl font-extrabold leading-tight">{offer.title}</h3>
      <p className="mt-3 inline-block w-fit rounded-lg bg-gold px-3 py-1.5 text-lg font-extrabold text-navy-900">{offer.highlight}</p>
      <ul className="mt-5 flex-1 space-y-2">
        {offer.points.map((p) => (
          <li key={p} className="flex items-start gap-2 text-sm font-medium text-white/85">
            <Check size={16} className="mt-0.5 shrink-0 text-gold" />
            {p}
          </li>
        ))}
      </ul>
      <Link to={to} onClick={onNavigate} className="mt-6 rounded-full bg-white py-3 text-center font-bold text-navy transition hover:bg-gold">
        Apply now
      </Link>
      <p className="mt-3 text-[11px] text-white/50">*Indicative rate. Final rate and approval are decided by the lender.</p>
    </div>
  )
}
