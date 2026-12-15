import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="px-5 py-32 text-center">
      <h1 className="text-6xl font-extrabold text-gold">404</h1>
      <p className="mt-4 text-lg font-semibold">This page does not exist.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-navy px-8 py-3 font-bold text-white hover:bg-navy-700">Go to home</Link>
    </section>
  )
}
