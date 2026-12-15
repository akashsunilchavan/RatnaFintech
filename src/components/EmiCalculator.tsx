import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, IndianRupee, Percent } from 'lucide-react'

type Unit = 'yr' | 'mo'

const inr = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n))

const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180

function point(cx: number, cy: number, r: number, deg: number): [number, number] {
  return [cx + r * Math.cos(toRad(deg)), cy + r * Math.sin(toRad(deg))]
}

function slicePath(cx: number, cy: number, r: number, start: number, end: number) {
  const [x1, y1] = point(cx, cy, r, start)
  const [x2, y2] = point(cx, cy, r, end)
  const large = end - start > 180 ? 1 : 0
  return `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`
}

interface Slice {
  key: string
  color: string
  start: number
  end: number
  pct: number
}

function PieChart({ principalPct }: { principalPct: number }) {
  const cx = 210
  const cy = 150
  const r = 105
  const interestPct = 100 - principalPct
  const split = (principalPct / 100) * 360

  const slices: Slice[] = [
    { key: 'principal', color: '#0B1F44', start: 0, end: split, pct: principalPct },
    { key: 'interest', color: '#C9A227', start: split, end: 360, pct: interestPct },
  ].filter((s) => s.pct > 0.005)

  return (
    <motion.svg
      viewBox="0 0 420 300"
      className="w-full max-w-md"
      initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      role="img"
      aria-label={`Principal ${principalPct.toFixed(2)} percent, interest ${interestPct.toFixed(2)} percent`}
    >
      {slices.map((s) => {
        const full = slices.length === 1
        const mid = (s.start + s.end) / 2
        const gap = full ? 0 : 7
        const dx = gap * Math.cos(toRad(mid))
        const dy = gap * Math.sin(toRad(mid))
        const [lx1, ly1] = point(cx, cy, r + 8, mid)
        const [lx2, ly2] = point(cx, cy, r + 24, mid)
        const [tx, ty] = point(cx, cy, r + 30, mid)
        const right = tx >= cx
        return (
          <g key={s.key}>
            {full ? (
              <circle cx={cx} cy={cy} r={r} fill={s.color} />
            ) : (
              <path d={slicePath(cx + dx, cy + dy, r, s.start, s.end)} fill={s.color} className="transition-all duration-500" />
            )}
            <line x1={lx1 + dx} y1={ly1 + dy} x2={lx2 + dx} y2={ly2 + dy} stroke={s.color} strokeWidth="1.5" />
            <text
              x={tx + dx}
              y={ty + dy + 4}
              textAnchor={right ? 'start' : 'end'}
              className="fill-navy text-[13px] font-bold"
            >
              {s.pct.toFixed(2)}%
            </text>
          </g>
        )
      })}
    </motion.svg>
  )
}

interface FieldProps {
  label: string
  icon: React.ReactNode
  value: string
  onChange: (v: string) => void
  inputMode: 'numeric' | 'decimal'
  suffix?: React.ReactNode
}

function Field({ label, icon, value, onChange, inputMode, suffix }: FieldProps) {
  const id = label.replace(/\s/g, '-').toLowerCase()
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-base font-bold text-navy">
        {label}
      </label>
      <div className="flex gap-3">
        <div className="flex min-w-0 flex-1 overflow-hidden rounded-md border border-navy/20 bg-white focus-within:border-gold">
          <span className="flex w-14 shrink-0 items-center justify-center border-r border-navy/20 bg-gray-100 text-navy">{icon}</span>
          <input
            id={id}
            inputMode={inputMode}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="min-w-0 flex-1 px-4 py-3 text-base font-medium text-navy outline-none"
          />
        </div>
        {suffix}
      </div>
    </div>
  )
}

export default function EmiCalculator() {
  const [amountText, setAmountText] = useState('2500000')
  const [rateText, setRateText] = useState('10.5')
  const [tenureText, setTenureText] = useState('20')
  const [unit, setUnit] = useState<Unit>('yr')

  const amount = Number(amountText) || 0
  const rate = Math.min(parseFloat(rateText) || 0, 100)
  const tenure = Number(tenureText) || 0
  const months = unit === 'yr' ? tenure * 12 : tenure

  const { emi, interest, total, principalPct } = useMemo(() => {
    if (amount <= 0 || months <= 0) return { emi: 0, interest: 0, total: 0, principalPct: 100 }
    const r = rate / 12 / 100
    const e = r === 0 ? amount / months : (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
    const t = e * months
    return { emi: e, interest: t - amount, total: t, principalPct: (amount / t) * 100 }
  }, [amount, rate, months])

  const onAmount = (v: string) => setAmountText(v.replace(/\D/g, '').slice(0, 10))
  const onRate = (v: string) => {
    const clean = v.replace(/[^0-9.]/g, '')
    const parts = clean.split('.')
    setRateText(parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : clean.slice(0, 6))
  }
  const onTenure = (v: string) => setTenureText(v.replace(/\D/g, '').slice(0, 3))

  const unitBtn = (u: Unit, label: string) => (
    <button
      type="button"
      onClick={() => setUnit(u)}
      aria-pressed={unit === u}
      className={`px-5 py-3 text-base font-bold transition ${unit === u ? 'bg-navy text-white' : 'bg-navy-100 text-navy hover:bg-gold-50'}`}
    >
      {label}
    </button>
  )

  return (
    <section id="emi" className="scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">EMI Calculator</h2>
          <p className="mt-3 text-base text-navy/80">Plan your finances better with our accurate EMI calculator.</p>
        </motion.div>

        <div className="overflow-hidden border border-navy/10 bg-white shadow-lg">
          <div className="grid lg:grid-cols-3">
            <div className="bg-gray-100">
              <div className="bg-navy-900 py-4 text-center text-2xl font-light tracking-wider text-white sm:text-3xl">EMI Calculator</div>
              <div className="space-y-6 p-6">
                <Field label="Loan Amount" icon={<IndianRupee size={18} />} inputMode="numeric" value={amountText ? inr(amount) : ''} onChange={onAmount} />
                <Field label="Interest Rate" icon={<Percent size={18} />} inputMode="decimal" value={rateText} onChange={onRate} />
                <Field
                  label="Loan Tenure"
                  icon={<Clock size={18} />}
                  inputMode="numeric"
                  value={tenureText}
                  onChange={onTenure}
                  suffix={
                    <div className="flex overflow-hidden rounded-md border border-navy/20">
                      {unitBtn('yr', 'Yr')}
                      {unitBtn('mo', 'Mo')}
                    </div>
                  }
                />
              </div>
            </div>

            <div className="flex flex-col divide-y divide-dotted divide-navy/30 border-y border-navy/10 lg:border-x lg:border-y-0">
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
                <p className="text-base text-navy/60">Loan EMI</p>
                <p className="mt-2 text-3xl font-extrabold text-navy">₹ {inr(emi)}</p>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
                <p className="text-base text-navy/60">Total Interest Payable</p>
                <p className="mt-2 text-2xl font-extrabold text-navy">₹ {inr(interest)}</p>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
                <p className="text-base text-navy/60">Total of Payments</p>
                <p className="text-base text-navy/60">(Principal + Interest)</p>
                <p className="mt-2 text-2xl font-extrabold text-navy">₹ {inr(total)}</p>
              </div>
            </div>

            <div className="flex flex-col items-center px-4 py-6">
              <h3 className="mb-2 text-base font-bold text-navy">Break-up of Total Payment</h3>
              <PieChart principalPct={principalPct} />
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border border-navy/10 px-4 py-2 text-sm text-navy/70">
                <span className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 bg-navy" />
                  Principal Loan Amount
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 bg-gold" />
                  Total Interest
                </span>
              </div>
            </div>
          </div>
          <div className="h-8 bg-navy-900" />
        </div>
      </div>
    </section>
  )
}
