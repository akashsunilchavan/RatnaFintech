import EmiCalculator from '../components/EmiCalculator'
import CtaBanner from '../components/CtaBanner'
import { usePageTitle } from '../hooks/usePageTitle'

export default function EmiPage() {
  usePageTitle('EMI Calculator')
  return (
    <>
      <EmiCalculator />
      <CtaBanner />
    </>
  )
}
