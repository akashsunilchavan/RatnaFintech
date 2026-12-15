import { motion } from 'framer-motion'
import Section from './Section'
import { reasons, steps } from '../data/content'

export default function Why() {
  return (
    <>
      <Section id="process" title="How it works" subtitle="From first call to disbursal, in four steps.">
        <div className="relative grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-navy-100 md:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative"
            >
              <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy font-extrabold text-gold">
                {i + 1}
              </div>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <section className="bg-navy px-5 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Why customers choose Ratna Fintech</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-bold text-gold-400">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{r.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
