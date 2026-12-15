import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Loans from '../components/Loans'
import CtaBanner from '../components/CtaBanner'
import AboutPreview from '../components/AboutPreview'
import Why from '../components/Why'
import Lenders from '../components/Lenders'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'
import BlogGrid from '../components/BlogGrid'
import Section from '../components/Section'
import Faq from '../components/Faq'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Loans />
      <CtaBanner />
      <AboutPreview />
      <Why />
      <Lenders />
      <Services />
      <Testimonials />
      <Section title="Blog" subtitle="Tips, guides and insights to help you borrow smarter.">
        <BlogGrid limit={3} />
        <div className="mt-8 text-center">
          <Link to="/blog" className="font-bold text-gold-600 hover:underline">View all articles</Link>
        </div>
      </Section>
      <Faq />
    </>
  )
}
