import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Calculator, FileText, Gift, Percent } from 'lucide-react'
import Section from './Section'

const services = [
  { title: 'Eligibility Calculator', text: 'Check how much loan you can get based on your income and existing EMIs.', to: '/eligibility-calculator', icon: Percent },
  { title: 'EMI Calculator', text: 'See your monthly instalments, total interest and repayment plan in seconds.', to: '/emi-calculator', icon: Calculator },
  { title: 'Special Offers', text: 'Explore current loan offers from our partner banks and NBFCs.', to: '/offers', icon: Gift },
  { title: 'Apply for Loan', text: 'Share your details and our team will shortlist the best lender for you.', to: '/apply', icon: FileText },
]

export default function Services() {
  return (
    <Section title="Services" subtitle="Comprehensive financial solutions tailored to your needs, from loans to expert guidance.">
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.1 }}>
            <Link to={s.to} className="group flex gap-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:border-gold hover:shadow-lg">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                <s.icon size={26} />
              </span>
              <span>
                <span className="block text-lg font-extrabold">{s.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-navy/70">{s.text}</span>
                <span className="mt-3 flex items-center gap-1 text-sm font-bold text-gold-600">
                  Read more <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
