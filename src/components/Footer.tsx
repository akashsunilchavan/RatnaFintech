import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company, loanTypes } from '../data/content'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Offers', to: '/offers' },
  { label: 'Blog', to: '/blog' },
  { label: 'Become a Partner', to: '/partner' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <>
      <footer className="bg-navy-900 px-5 py-14 text-white sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
          <div>
            <img src="/logo-light.png" alt="Ratna Fintech" className="h-12 w-auto" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">{company.tagline}. Loans from 50+ banks and 30+ NBFCs.</p>
          </div>
          <div>
            <h3 className="mb-3 font-bold text-gold-400">Loans</h3>
            <ul className="space-y-2 text-sm text-white/75">
              {loanTypes.map((l) => (
                <li key={l.id}><Link to={`/loans/${l.id}`} className="hover:text-white">{l.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-bold text-gold-400">Useful links</h3>
            <ul className="space-y-2 text-sm text-white/75">
              {links.map((l) => (
                <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>
              ))}
              <li><Link to="/emi-calculator" className="hover:text-white">EMI Calculator</Link></li>
              <li><Link to="/eligibility-calculator" className="hover:text-white">Eligibility Calculator</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-bold text-gold-400">Contact us</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /><span>{company.address.join(', ')}</span></li>
              <li><a href={`tel:+91${company.phone}`} className="flex gap-2 hover:text-white"><Phone size={16} className="text-gold" />{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className="flex gap-2 hover:text-white"><Mail size={16} className="text-gold" />{company.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Ratna Fintech. Loan approval, rates and terms are decided by the lending institution. Bank and NBFC names belong to their respective owners.</p>
          <p className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of service</Link>
          </p>
        </div>
      </footer>
      <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110">
        <MessageCircle size={28} />
      </a>
    </>
  )
}
