import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { usePageTitle } from '../hooks/usePageTitle'

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
const num = (v: string) => Number(v.replace(/[^0-9.]/g, '')) || 0

function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = label.replace(/\s/g, '-').toLowerCase()
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">{label}</label>
      <input id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-md border border-navy/20 px-4 py-3 font-medium outline-none focus:border-gold" />
    </div>
  )
}

export default function Eligibility() {
  usePageTitle('Eligibility Calculator')
  const [income, setIncome] = useState('75000')
  const [emis, setEmis] = useState('0')
  const [rate, setRate] = useState('10.5')
  const [years, setYears] = useState('15')

  const { maxEmi, amount } = useMemo(() => {
    const e = Math.max(num(income) * 0.5 - num(emis), 0)
    const r = num(rate) / 1200
    const n = num(years) * 12
    if (e <= 0 || n <= 0) return { maxEmi: 0, amount: 0 }
    const a = r === 0 ? e * n : (e * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n))
    return { maxEmi: e, amount: a }
  }, [income, emis, rate, years])

  return (
    <>
      <PageHeader title="Eligibility Calculator" subtitle="Estimate how much loan you may get based on your income and existing EMIs." />
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 rounded-3xl border border-navy-100 bg-white p-6 shadow-xl sm:p-10 md:grid-cols-2">
          <div className="space-y-5">
            <Input label="Monthly net income (₹)" value={income} onChange={setIncome} />
            <Input label="Existing monthly EMIs (₹)" value={emis} onChange={setEmis} />
            <Input label="Interest rate (% p.a.)" value={rate} onChange={setRate} />
            <Input label="Tenure (years)" value={years} onChange={setYears} />
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-navy p-8 text-center text-white">
            <p className="text-sm font-semibold text-white/70">You may be eligible for up to</p>
            <p className="mt-2 text-4xl font-extrabold text-gold">{inr(amount)}</p>
            <p className="mt-4 text-sm text-white/70">with a monthly EMI of {inr(maxEmi)}</p>
            <Link to="/apply" className="mt-8 rounded-full bg-gold py-3 font-bold text-navy-900 transition hover:bg-gold-400">Apply for a loan</Link>
            <p className="mt-4 text-[11px] text-white/50">Indicative estimate assuming up to 50% of income goes to EMIs. Actual eligibility is decided by the lender.</p>
          </div>
        </div>
      </section>
    </>
  )
}
