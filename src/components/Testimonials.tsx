import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Section from './Section'
import { testimonials } from '../data/content'

export default function Testimonials() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  const t = testimonials[i]

  return (
    <Section title="What customers say" className="bg-navy-100/50">
      <div className="mx-auto max-w-3xl text-center">
        <Quote className="mx-auto mb-6 text-gold" size={40} />
        <div className="min-h-[9rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-xl font-medium leading-relaxed sm:text-2xl">{t.text}</p>
              <p className="mt-5 text-sm font-semibold text-navy/60">{t.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show review ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-2.5 rounded-full transition-all ${idx === i ? 'w-8 bg-gold' : 'w-2.5 bg-navy/20'}`}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
