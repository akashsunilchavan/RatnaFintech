import PageHeader from '../components/PageHeader'
import Loans from '../components/Loans'
import Lenders from '../components/Lenders'
import CtaBanner from '../components/CtaBanner'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Products() {
  usePageTitle('Loan Products')
  return (
    <>
      <PageHeader title="Loan Products" subtitle="Business, personal, home, car and mortgage loans from 50+ banks and 30+ NBFCs." />
      <Loans title="Choose your loan" subtitle="Open a loan type to see features, documents and eligibility." />
      <Lenders />
      <CtaBanner />
    </>
  )
}
