import PageHeader from '../components/PageHeader'
import OfferCard from '../components/OfferCard'
import { offers } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Offers() {
  usePageTitle('Special Offers')
  return (
    <>
      <PageHeader title="Special Offers" subtitle="Current loan offers from our partner banks and NBFCs." />
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </div>
      </section>
    </>
  )
}
