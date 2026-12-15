import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Send } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import OfferPopup from './OfferPopup'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar />
      <main className={pathname === '/' ? '' : 'pt-16'}>
        <Outlet />
      </main>
      <Footer />
      <OfferPopup />
      <Link to="/apply" className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 items-center gap-2 rounded-l-xl bg-gold px-4 py-3 text-sm font-extrabold text-navy-900 shadow-xl transition hover:bg-gold-400">
        <Send size={16} />
        Apply Now
      </Link>
    </>
  )
}
