import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Section from './Section'
import { company, loanTypes } from '../data/content'

interface FormState {
  name: string
  phone: string
  loan: string
  amount: string
  city: string
}

const empty: FormState = { name: '', phone: '', loan: loanTypes[0].title, amount: '', city: '' }

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState<FormState>(() => {
    const t = loanTypes.find((l) => l.id === params.get('loan'))
    return t ? { ...empty, loan: t.title } : empty
  })
  const [sent, setSent] = useState(false)

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const text = [
      'New loan enquiry',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Loan type: ${form.loan}`,
      `Amount: ${form.amount}`,
      `City: ${form.city}`,
    ].join('\n')
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
    setForm(empty)
  }

  const field = 'w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm font-medium focus:border-gold focus:outline-none'

  return (
    <Section id="contact" title="Apply or talk to us" subtitle="Fill the form and we will continue on WhatsApp, or call us directly." className="bg-navy-100/50">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-xl sm:grid-cols-2 sm:p-8">
          <input required placeholder="Full name" value={form.name} onChange={set('name')} className={field} aria-label="Full name" />
          <input
            required
            type="tel"
            pattern="[0-9]{10}"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={set('phone')}
            className={field}
            aria-label="Mobile number"
          />
          <select value={form.loan} onChange={set('loan')} className={field} aria-label="Loan type">
            {loanTypes.map((l) => (
              <option key={l.id}>{l.title}</option>
            ))}
          </select>
          <input required placeholder="Loan amount needed" value={form.amount} onChange={set('amount')} className={field} aria-label="Loan amount" />
          <input placeholder="City" value={form.city} onChange={set('city')} className={`${field} sm:col-span-2`} aria-label="City" />
          <button type="submit" className="rounded-full bg-navy py-4 font-bold text-white transition hover:bg-navy-700 sm:col-span-2">
            Send enquiry on WhatsApp
          </button>
          {sent && <p className="text-sm font-semibold text-gold-600 sm:col-span-2" role="status">Enquiry opened in WhatsApp. We will reply shortly.</p>}
        </form>
        <div className="space-y-6 rounded-3xl bg-navy p-8 text-white">
          <div>
            <p className="text-sm font-semibold text-gold-400">Contact person</p>
            <p className="text-xl font-extrabold">{company.contactPerson}</p>
          </div>
          <a href={`tel:+91${company.phone}`} className="flex items-center gap-3 font-semibold hover:text-gold-400">
            <Phone className="text-gold" size={20} />
            {company.phone}
          </a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-3 font-semibold hover:text-gold-400">
            <Mail className="text-gold" size={20} />
            {company.email}
          </a>
          <a href={company.mapUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 font-semibold hover:text-gold-400">
            <MapPin className="mt-0.5 shrink-0 text-gold" size={20} />
            <span>
              {company.address.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </span>
          </a>
        </div>
      </div>
    </Section>
  )
}
