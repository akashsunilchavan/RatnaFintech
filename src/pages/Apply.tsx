import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Apply() {
  usePageTitle('Apply for a Loan')
  return (
    <>
      <PageHeader title="Apply" subtitle="Tell us what you need. We compare lenders and come back with the best offer." />
      <Contact />
    </>
  )
}
