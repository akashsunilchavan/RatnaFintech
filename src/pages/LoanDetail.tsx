import { Link, useParams } from 'react-router-dom'
import { Calculator, Check, Phone, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Faq from '../components/Faq'
import NotFound from './NotFound'
import { company, loanTypes } from '../data/content'
import { loanExtras } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="mb-4 text-xl font-extrabold">{title}</h2>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm font-medium text-navy/80">
            <Check size={18} className="mt-0.5 shrink-0 text-gold-600" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function LoanDetail() {
  const { id } = useParams()
  const loan = loanTypes.find((l) => l.id === id)
  usePageTitle(loan?.title)
  if (!loan) return <NotFound />
  const extra = loanExtras[loan.id]

  return (
    <>
      <PageHeader title={loan.title} subtitle={loan.blurb} />
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-12">
            <List title="Key features" items={loan.points} />
            <List title="Documents required" items={extra.documents} />
            <List title="Who can apply" items={extra.eligibility} />
          </div>
          <aside className="h-fit rounded-3xl border border-navy-100 bg-white p-6 shadow-xl lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-navy/60">Indicative interest rate from</p>
            <p className="text-4xl font-extrabold text-gold-600">{loan.rate.toFixed(2)}<span className="ml-1 text-base text-navy/70">% p.a.*</span></p>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-navy/60">Loan amount up to</dt><dd className="font-bold">{inr(loan.maxAmount)}</dd></div>
              <div className="flex justify-between"><dt className="text-navy/60">Tenure up to</dt><dd className="font-bold">{loan.maxTenure} years</dd></div>
            </dl>
            <Link to={`/apply?loan=${loan.id}`} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-navy py-3 font-bold text-white transition hover:bg-navy-700"><Send size={16} />Apply now</Link>
            <a href={`tel:+91${company.phone}`} className="mt-3 flex items-center justify-center gap-2 rounded-full border-2 border-gold py-3 font-bold text-gold-600 transition hover:bg-gold-50"><Phone size={16} />Call {company.phone}</a>
            <Link to="/emi-calculator" className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-navy/70 hover:text-gold-600"><Calculator size={16} />Calculate your EMI</Link>
            <p className="mt-4 text-[11px] text-navy/50">*Indicative. Final rate, amount and tenure depend on the lender and your profile.</p>
          </aside>
        </div>
      </section>
      <Faq />
    </>
  )
}
