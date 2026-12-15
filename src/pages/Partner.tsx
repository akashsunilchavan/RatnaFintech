import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { company } from '../data/content'
import { partnerPerks } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Partner() {
  usePageTitle('Become a Partner')
  return (
    <>
      <PageHeader title="Become a Partner" subtitle="Connect your customers with 50+ banks and 30+ NBFCs through Ratna Fintech." />
      <Section title="Why partner with us">
        <div className="grid gap-6 md:grid-cols-3">
          {partnerPerks.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-gold-600">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">{p.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi Ratna Fintech, I want to become a partner.')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-bold text-white">
            <MessageCircle size={18} />
            WhatsApp us
          </a>
          <a href={`tel:+91${company.phone}`} className="flex items-center gap-2 rounded-full bg-navy px-7 py-3 font-bold text-white">
            <Phone size={18} />
            Call {company.phone}
          </a>
        </div>
      </Section>
    </>
  )
}
