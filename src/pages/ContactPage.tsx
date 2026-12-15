import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ContactPage() {
  usePageTitle('Contact')
  return (
    <>
      <PageHeader title="Contact" subtitle="Call, WhatsApp or visit our Akurdi office." />
      <Contact />
    </>
  )
}
