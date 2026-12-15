import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { company, loanTypes } from '../data/content'
import { useCountUp } from '../hooks/useCountUp'

function Stat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const n = useCountUp(ref, value)
  return (
    <div ref={ref}>
      <div className="text-3xl font-extrabold text-gold">{n}+</div>
      <div className="text-sm font-medium text-white/70">{label}</div>
    </div>
  )
}

const MotionLink = motion.create(Link)

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-900 px-5 pb-24 pt-32 text-white sm:px-8 sm:pt-40">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-navy-700 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-2 text-sm font-semibold text-gold-400"
          >
            <ShieldCheck size={16} />
            Loan partner for Pune and Pimpri-Chinchwad
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl"
          >
            One application. 80+ lenders. The loan that fits you.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
          >
            Business, personal, home, car and mortgage loans arranged through 50+ banks and 30+ NBFCs, with a local team that handles the paperwork.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              to="/apply"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-navy-900 transition hover:bg-gold-400"
            >
              Apply for a loan
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi Ratna Fintech, I need a loan.')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 font-bold transition hover:bg-white/10"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </motion.div>
          <div className="mt-12 flex gap-12">
            <Stat value={50} label="Partner banks" />
            <Stat value={30} label="Partner NBFCs" />
            <Stat value={5} label="Loan types" />
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="animate-float rounded-3xl bg-white p-8 shadow-2xl">
            <img src="/mark.png" alt="" className="mx-auto h-36 w-auto" />
            <p className="mt-4 text-center text-sm font-semibold text-navy/60">Check your loan options</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {loanTypes.map((l, i) => (
                <MotionLink
                  key={l.id}
                  to="/loans"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className={`flex items-center gap-2 rounded-xl bg-navy-100 px-3 py-3 text-sm font-bold text-navy transition hover:bg-gold-50 ${
                    i === loanTypes.length - 1 ? 'col-span-2' : ''
                  }`}
                >
                  <l.icon size={18} className="text-gold-600" />
                  {l.title}
                </MotionLink>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
