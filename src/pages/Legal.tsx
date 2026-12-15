import PageHeader from '../components/PageHeader'
import { company } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'

const content = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Information we collect', 'We collect the details you share with us, such as your name, phone number, loan requirement and city, when you contact us or submit an enquiry.'],
      ['How we use it', 'We use your details to understand your requirement, shortlist suitable lenders and contact you about your enquiry. We may share your details with partner banks and NBFCs only to process your loan request.'],
      ['Your choices', `You can ask us to update or delete your details at any time by writing to ${company.email}.`],
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      ['Our role', 'Ratna Fintech helps customers connect with banks and NBFCs. Loan approval, interest rates, fees and terms are decided solely by the lending institution.'],
      ['Information on this website', 'Rates, limits and calculators are indicative and for general guidance. They are not an offer or commitment to lend.'],
      ['Contact', `For questions about these terms, contact us at ${company.email}.`],
    ],
  },
}

export default function Legal({ kind }: { kind: keyof typeof content }) {
  const page = content[kind]
  usePageTitle(page.title)
  return (
    <>
      <PageHeader title={page.title} />
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-8">
          {page.sections.map(([h, p]) => (
            <div key={h}>
              <h2 className="text-xl font-extrabold">{h}</h2>
              <p className="mt-2 leading-relaxed text-navy/75">{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
