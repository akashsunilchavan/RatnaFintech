import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Phone } from 'lucide-react'
import Section from './Section'
import { company } from '../data/content'

const checks = ['Partnered with 50+ banks and 30+ NBFCs', 'One-stop destination for all loans', 'Local team in Akurdi, Pune', 'Clear rates, fees and process']

export default function AboutPreview() {
  return (
    <Section title="Building trust through financial solutions" subtitle="Ratna Fintech connects customers with banks and NBFCs so you get the right loan without running from branch to branch.">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm font-semibold">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold-600" />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link to="/about" className="rounded-full bg-navy px-7 py-3 font-bold text-white transition hover:bg-navy-700">Know more about us</Link>
            <a href={`tel:+91${company.phone}`} className="flex items-center gap-2 font-bold text-gold-600">
              <Phone size={18} />
              {company.contactPerson}: {company.phone}
            </a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="flex items-center justify-center rounded-3xl bg-navy-100/60 p-12">
          <img src="/mark.png" alt="" className="h-48 w-auto animate-float" />
        </motion.div>
      </div>
    </Section>
  )
}
