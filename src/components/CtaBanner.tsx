import { Phone } from 'lucide-react'
import { company } from '../data/content'

export default function CtaBanner() {
  return (
    <section className="bg-navy px-5 py-14 text-center text-white sm:px-8">
      <h2 className="text-3xl font-extrabold">Start Your Financial Journey</h2>
      <p className="mt-2 text-white/75">One call. One tap. Your financial freedom starts here.</p>
      <a href={`tel:+91${company.phone}`} className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-gold px-8 py-3 font-bold text-gold-400 transition hover:bg-gold hover:text-navy-900">
        <Phone size={18} />
        +91 {company.phone}
      </a>
    </section>
  )
}
