import type { LucideIcon } from 'lucide-react'
import { Briefcase, Building2, Car, Home, UserRound } from 'lucide-react'

export const company = {
  name: 'Ratna Fintech',
  tagline: 'Your Financial Growth Partner',
  contactPerson: 'Siddhesh Thorat',
  phone: '7796796809',
  whatsapp: '917796796809',
  email: 'ratna.fintech@gmail.com',
  address: ['Shop 416, A Wing, 4th Floor', 'Jai Ganesh Vision, Akurdi', 'Pune, Maharashtra - 411035'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jai+Ganesh+Vision+Akurdi+Pune+411035',
}

export interface LoanType {
  id: string
  title: string
  icon: LucideIcon
  blurb: string
  points: string[]
  rate: number
  maxAmount: number
  maxTenure: number
}

export const loanTypes: LoanType[] = [
  {
    id: 'business',
    title: 'Business Loan',
    icon: Briefcase,
    blurb: 'Working capital, machinery and expansion funding for shops, firms and companies.',
    points: ['Unsecured and secured options', 'GST and ITR based eligibility', 'Quick disbursal'],
    rate: 14,
    maxAmount: 5000000,
    maxTenure: 5,
  },
  {
    id: 'personal',
    title: 'Personal Loan',
    icon: UserRound,
    blurb: 'For weddings, travel, medical needs or any plan that cannot wait.',
    points: ['Minimal documents', 'Salaried and self-employed', 'No collateral'],
    rate: 11.5,
    maxAmount: 2500000,
    maxTenure: 5,
  },
  {
    id: 'home',
    title: 'Home Loan',
    icon: Home,
    blurb: 'Buy, build or transfer your home loan to a lender with a better rate.',
    points: ['Balance transfer with top-up', 'Long tenures up to 30 years', 'Construction and resale'],
    rate: 8.5,
    maxAmount: 20000000,
    maxTenure: 30,
  },
  {
    id: 'car',
    title: 'Car Loan',
    icon: Car,
    blurb: 'New and used car finance with the lender that gives you the best terms.',
    points: ['Up to 100% on-road funding', 'New and pre-owned', 'Fast approvals'],
    rate: 9,
    maxAmount: 3000000,
    maxTenure: 7,
  },
  {
    id: 'mortgage',
    title: 'Mortgage Loan',
    icon: Building2,
    blurb: 'Raise large funds against your residential or commercial property.',
    points: ['Loan against property', 'Lower rates than unsecured', 'Long repayment period'],
    rate: 10,
    maxAmount: 30000000,
    maxTenure: 15,
  },
]

export interface Lender {
  name: string
  slug: string
  type: 'Bank' | 'NBFC'
  logo: boolean
  symbolOnly?: boolean
}

export const lenders: Lender[] = [
  { name: 'State Bank of India', slug: 'sbi', type: 'Bank', logo: true, symbolOnly: true },
  { name: 'HDFC Bank', slug: 'hdfc', type: 'Bank', logo: true },
  { name: 'ICICI Bank', slug: 'icici', type: 'Bank', logo: true },
  { name: 'Axis Bank', slug: 'axis', type: 'Bank', logo: true },
  { name: 'Kotak Mahindra Bank', slug: 'kotak', type: 'Bank', logo: true },
  { name: 'Bank of Baroda', slug: 'bob', type: 'Bank', logo: true },
  { name: 'Punjab National Bank', slug: 'pnb', type: 'Bank', logo: true },
  { name: 'Canara Bank', slug: 'canara', type: 'Bank', logo: true },
  { name: 'Union Bank of India', slug: 'union', type: 'Bank', logo: true },
  { name: 'Bank of Maharashtra', slug: 'bom', type: 'Bank', logo: true },
  { name: 'Bank of India', slug: 'boi', type: 'Bank', logo: true },
  { name: 'Indian Bank', slug: 'indian-bank', type: 'Bank', logo: true },
  { name: 'Central Bank of India', slug: 'central-bank', type: 'Bank', logo: true },
  { name: 'UCO Bank', slug: 'uco', type: 'Bank', logo: true },
  { name: 'Indian Overseas Bank', slug: 'iob', type: 'Bank', logo: true },
  { name: 'IDBI Bank', slug: 'idbi', type: 'Bank', logo: true },
  { name: 'Punjab & Sind Bank', slug: 'psb', type: 'Bank', logo: true },
  { name: 'IDFC FIRST Bank', slug: 'idfc', type: 'Bank', logo: true },
  { name: 'Yes Bank', slug: 'yes', type: 'Bank', logo: true },
  { name: 'IndusInd Bank', slug: 'indusind', type: 'Bank', logo: true },
  { name: 'Federal Bank', slug: 'federal', type: 'Bank', logo: true },
  { name: 'RBL Bank', slug: 'rbl', type: 'Bank', logo: true },
  { name: 'Bandhan Bank', slug: 'bandhan', type: 'Bank', logo: true },
  { name: 'AU Small Finance Bank', slug: 'au', type: 'Bank', logo: true },
  { name: 'Equitas Small Finance Bank', slug: 'equitas', type: 'Bank', logo: true },
  { name: 'Ujjivan Small Finance Bank', slug: 'ujjivan', type: 'Bank', logo: true },
  { name: 'Karur Vysya Bank', slug: 'kvb', type: 'Bank', logo: true },
  { name: 'South Indian Bank', slug: 'sib', type: 'Bank', logo: true },
  { name: 'City Union Bank', slug: 'cub', type: 'Bank', logo: true },
  { name: 'J&K Bank', slug: 'jkb', type: 'Bank', logo: true },
  { name: 'Karnataka Bank', slug: 'karnataka', type: 'Bank', logo: true },
  { name: 'Tamilnad Mercantile Bank', slug: 'tmb', type: 'Bank', logo: true },
  { name: 'DBS Bank', slug: 'dbs', type: 'Bank', logo: true },
  { name: 'HSBC', slug: 'hsbc', type: 'Bank', logo: true },
  { name: 'Standard Chartered', slug: 'sc', type: 'Bank', logo: true },
  { name: 'Citibank', slug: 'citi', type: 'Bank', logo: true },
  { name: 'Bajaj Finserv', slug: 'bajaj-finserv', type: 'NBFC', logo: true, symbolOnly: true },
  { name: 'Aditya Birla Capital', slug: 'aditya-birla-capital', type: 'NBFC', logo: true },
  { name: 'Tata Capital', slug: 'tata-capital', type: 'NBFC', logo: false },
  { name: 'L&T Finance', slug: 'lt-finance', type: 'NBFC', logo: false },
  { name: 'Piramal Finance', slug: 'piramal', type: 'NBFC', logo: false },
  { name: 'Hero FinCorp', slug: 'hero-fincorp', type: 'NBFC', logo: false },
  { name: 'Poonawalla Fincorp', slug: 'poonawalla', type: 'NBFC', logo: false },
  { name: 'Fullerton India', slug: 'fullerton', type: 'NBFC', logo: false },
  { name: 'Mahindra Finance', slug: 'mahindra-finance', type: 'NBFC', logo: false },
  { name: 'Shriram Finance', slug: 'shriram', type: 'NBFC', logo: false },
]

export const steps = [
  { title: 'Tell us what you need', text: 'Share the loan type, amount and your basic details by call, WhatsApp or the form below.' },
  { title: 'We compare lenders', text: 'We check your profile against 50+ banks and 30+ NBFCs and shortlist the best rate and terms.' },
  { title: 'Submit documents', text: 'We guide you on the exact documents each lender needs and handle the file follow-up.' },
  { title: 'Get funds disbursed', text: 'Once approved, the amount is credited directly to your account.' },
]

export const reasons = [
  { title: 'One application, many lenders', text: 'We work with 50+ banks and 30+ NBFCs, so you compare offers instead of visiting each branch.' },
  { title: 'Local team in Pune', text: 'Walk into our Akurdi office or reach us on WhatsApp. You always talk to a real person.' },
  { title: 'Transparent process', text: 'Rates, fees and tenure are explained upfront, with no surprise charges.' },
  { title: 'Document support', text: 'We prepare and verify your file before submission to avoid rejections and delays.' },
]

export const testimonials = [
  { name: 'Customer review', role: 'Business loan, Pimpri-Chinchwad', text: 'Ratna Fintech compared several lenders and got my working capital sanctioned much faster than I expected.' },
  { name: 'Customer review', role: 'Home loan transfer, Akurdi', text: 'They moved my home loan to a lower rate and explained every charge before I signed.' },
  { name: 'Customer review', role: 'Car loan, Pune', text: 'Simple documents, quick follow-up and a clear EMI plan. I got my car the same week.' },
]

export const faqs = [
  { q: 'Which loans does Ratna Fintech offer?', a: 'We arrange business, personal, home, car and mortgage loans through our network of banks and NBFCs.' },
  { q: 'How many lenders do you work with?', a: 'More than 50 banks and more than 30 NBFCs, which lets us match you with the lender that suits your profile.' },
  { q: 'What documents do I need?', a: 'Usually identity proof, address proof, income documents and bank statements. Business and property loans need a few extra papers. We share the exact list for your case.' },
  { q: 'Is there a charge for your service?', a: 'Contact us to discuss. We explain all fees clearly before you proceed.' },
  { q: 'How long does approval take?', a: 'It depends on the loan type and lender. Personal and business loans can be quick, while home and mortgage loans take longer because of property checks.' },
]
