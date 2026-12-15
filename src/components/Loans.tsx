import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Send } from 'lucide-react'
import Section from './Section'
import { company, loanTypes } from '../data/content'

interface LoansProps {
  title?: string
  subtitle?: string
}

export default function Loans({ title = 'Loan Products', subtitle = 'Discover wide-ranging loan options designed to fit your needs and fuel your goals.' }: LoansProps) {
  return (
    <Section id="loans" title={title} subtitle={subtitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loanTypes.map((l, i) => (
          <motion.article
            key={l.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
          >
            <Link to={`/loans/${l.id}`} className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                <l.icon size={24} />
              </span>
              <span>
                <span className="block text-lg font-extrabold">{l.title}</span>
                <span className="block text-xs font-medium text-navy/60">Indicative rates starting at just</span>
              </span>
            </Link>
            <p className="mt-5 text-4xl font-extrabold text-gold-600">
              {l.rate.toFixed(2)}
              <span className="ml-1 text-sm font-bold text-navy/70">% P.A.*</span>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={`tel:+91${company.phone}`} className="flex items-center justify-center gap-2 rounded-lg border-2 border-gold py-2.5 text-sm font-bold text-gold-600 transition hover:bg-gold-50">
                <Phone size={15} />
                Call Now
              </a>
              <Link to={`/apply?loan=${l.id}`} className="flex items-center justify-center gap-2 rounded-lg bg-navy py-2.5 text-sm font-bold text-white transition hover:bg-navy-700">
                <Send size={15} />
                Apply
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-6 text-xs text-navy/50">*Indicative rates. Final rate depends on the lender and your profile.</p>
    </Section>
  )
}
