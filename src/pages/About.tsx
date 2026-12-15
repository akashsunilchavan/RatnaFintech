import PageHeader from '../components/PageHeader'
import AboutPreview from '../components/AboutPreview'
import Why from '../components/Why'
import Lenders from '../components/Lenders'
import CtaBanner from '../components/CtaBanner'
import { usePageTitle } from '../hooks/usePageTitle'

export default function About() {
  usePageTitle('About Us')
  return (
    <>
      <PageHeader title="About Us" subtitle="Ratna Fintech is your financial growth partner in Pune." />
      <AboutPreview />
      <Why />
      <Lenders />
      <CtaBanner />
    </>
  )
}
