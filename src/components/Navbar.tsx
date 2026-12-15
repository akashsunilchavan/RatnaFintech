import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { company } from '../data/content'
import { navItems } from '../data/site'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold transition hover:text-gold-600 ${isActive ? 'text-gold-600' : 'text-navy/80'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white/90 backdrop-blur'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="Ratna Fintech home">
          <img src="/logo.png" alt="Ratna Fintech" className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <NavLink to={item.to} end={item.to === '/loans'} className={(s) => `flex items-center gap-1 ${linkClass(s)}`}>
                  {item.label}
                  <ChevronDown size={14} />
                </NavLink>
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="w-56 rounded-xl border border-navy-100 bg-white p-2 shadow-xl">
                    {item.children.map((c) => (
                      <Link key={c.to} to={c.to} className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy/80 hover:bg-gold-50 hover:text-navy">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/partner" className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-gold hover:text-navy-900 sm:block">
            Become a Partner
          </Link>
          <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-lg p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[80vh] overflow-y-auto border-t border-navy-100 bg-white lg:hidden" aria-label="Mobile">
            <div className="flex flex-col px-5 py-3">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link to={item.to} className="block py-3 text-base font-bold">{item.label}</Link>
                  {item.children?.map((c) => (
                    <Link key={c.to} to={c.to} className="block py-2 pl-4 text-sm font-semibold text-navy/70">{c.label}</Link>
                  ))}
                </div>
              ))}
              <Link to="/partner" className="mt-3 rounded-full bg-navy py-3 text-center font-bold text-white">Become a Partner</Link>
              <a href={`tel:+91${company.phone}`} className="mt-2 rounded-full bg-gold py-3 text-center font-bold text-navy-900">Call {company.phone}</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
