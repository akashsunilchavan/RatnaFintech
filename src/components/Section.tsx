import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SectionProps {
  id?: string
  title?: string
  subtitle?: string
  className?: string
  children: ReactNode
}

export default function Section({ id, title, subtitle, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-20 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="mb-12 max-w-2xl"
          >
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
            {subtitle && <p className="mt-3 text-base leading-relaxed text-navy/70">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
