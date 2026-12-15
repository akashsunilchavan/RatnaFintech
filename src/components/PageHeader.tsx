import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

interface PageHeaderProps {
  title: string
  subtitle?: string
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-navy-900 px-5 py-14 text-white sm:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm font-medium text-white/60">
          <Link to="/" className="hover:text-gold-400">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gold-400">{title}</span>
        </nav>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75">{subtitle}</p>}
      </motion.div>
    </div>
  )
}
