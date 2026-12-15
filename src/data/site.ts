export interface NavItem {
  label: string
  to: string
  children?: { label: string; to: string }[]
}

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Loans',
    to: '/loans',
    children: [
      { label: 'Business Loan', to: '/loans/business' },
      { label: 'Personal Loan', to: '/loans/personal' },
      { label: 'Home Loan', to: '/loans/home' },
      { label: 'Car Loan', to: '/loans/car' },
      { label: 'Mortgage Loan', to: '/loans/mortgage' },
    ],
  },
  {
    label: 'Tools',
    to: '/emi-calculator',
    children: [
      { label: 'EMI Calculator', to: '/emi-calculator' },
      { label: 'Eligibility Calculator', to: '/eligibility-calculator' },
    ],
  },
  { label: 'Offers', to: '/offers' },
  { label: 'About Us', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export interface Offer {
  id: string
  title: string
  highlight: string
  points: string[]
  loan: string
  image?: string
  popup: boolean
}

export const offers: Offer[] = [
  {
    id: 'car',
    title: 'Drive your dream car home',
    highlight: 'Car loans from 9% p.a.*',
    points: ['Up to 100% on-road funding', 'New and pre-owned cars', 'Quick sanction and doorstep support'],
    loan: 'car',
    popup: true,
  },
  {
    id: 'home-transfer',
    title: 'Pay less on your home loan',
    highlight: 'Home loans from 8.5% p.a.*',
    points: ['Balance transfer with top-up', 'Tenure up to 30 years', 'We compare 50+ banks and NBFCs'],
    loan: 'home',
    popup: true,
  },
  {
    id: 'business',
    title: 'Fund your next stage of growth',
    highlight: 'Business loans from 14% p.a.*',
    points: ['Working capital and expansion', 'GST and ITR based eligibility', 'Secured and unsecured options'],
    loan: 'business',
    popup: false,
  },
  {
    id: 'mortgage',
    title: 'Unlock the value of your property',
    highlight: 'Mortgage loans from 10% p.a.*',
    points: ['Loan against residential or commercial property', 'Lower rates than unsecured loans', 'Long repayment period'],
    loan: 'mortgage',
    popup: false,
  },
]

export const loanExtras: Record<string, { documents: string[]; eligibility: string[] }> = {
  business: {
    documents: ['PAN and Aadhaar of owners', 'Business registration and GST certificate', 'Last 2 years ITR and financials', 'Last 12 months bank statements'],
    eligibility: ['Business running for at least 2 years', 'Indian resident aged 21 to 65', 'Steady turnover and good credit history'],
  },
  personal: {
    documents: ['PAN and Aadhaar', 'Last 3 months salary slips or ITR', 'Last 6 months bank statements', 'Address proof'],
    eligibility: ['Salaried or self-employed', 'Age 21 to 60', 'Stable income and a healthy credit score'],
  },
  home: {
    documents: ['PAN and Aadhaar', 'Income proof and bank statements', 'Property papers and agreement', 'Existing loan statement for balance transfer'],
    eligibility: ['Salaried or self-employed', 'Age 21 to 65', 'Clear property title and good repayment record'],
  },
  car: {
    documents: ['PAN and Aadhaar', 'Income proof and bank statements', 'Address proof', 'Car quotation or invoice'],
    eligibility: ['Salaried or self-employed', 'Age 21 to 65', 'Stable income and good credit history'],
  },
  mortgage: {
    documents: ['PAN and Aadhaar', 'Property ownership documents', 'Income proof and bank statements', 'Business proof for self-employed applicants'],
    eligibility: ['Owner of residential or commercial property', 'Age 25 to 65', 'Sufficient repayment capacity'],
  },
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  body: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'improve-cibil-score-before-applying',
    title: 'How to improve your CIBIL score before applying for a loan',
    category: 'Credit',
    date: '10 December 2026',
    excerpt: 'A higher score means better rates and faster approvals. Here are practical steps you can start today.',
    body: [
      'Lenders use your credit score to judge how reliably you repay. A higher score usually means lower interest rates and fewer questions during approval.',
      'Pay every EMI and credit card bill on or before the due date. Even one late payment can pull your score down.',
      'Keep your credit card usage well below your limit, avoid applying to many lenders at the same time, and check your credit report for errors before you apply.',
    ],
  },
  {
    slug: 'home-loan-balance-transfer-guide',
    title: 'Home loan balance transfer: when does it make sense?',
    category: 'Home Loan',
    date: '5 December 2026',
    excerpt: 'Moving your home loan to a new lender can cut your interest cost. Learn how to decide.',
    body: [
      'A balance transfer moves your outstanding home loan to another lender that offers a lower interest rate or better terms.',
      'It works best when your remaining tenure is long and the rate difference is meaningful. Compare the saving in total interest against processing fees and any foreclosure charges.',
      'Ask us to compare offers from multiple banks and NBFCs so you can see the real saving before you decide.',
    ],
  },
  {
    slug: 'business-loan-documents-checklist',
    title: 'Business loan documents checklist for 2026',
    category: 'Business Loan',
    date: '1 December 2026',
    excerpt: 'Keep these papers ready to avoid delays when you apply for a business loan.',
    body: [
      'Having your documents ready is the fastest way to speed up a business loan. Lenders usually ask for identity and address proof of the owners, business registration papers and GST certificate.',
      'You will also need recent income tax returns, financial statements and 12 months of bank statements.',
      'Requirements differ between lenders and loan types. Share your profile with us and we will give you the exact list.',
    ],
  },
]

export const partnerPerks = [
  { title: 'A wide lender network', text: 'Offer your customers choices from 50+ banks and 30+ NBFCs through one partner.' },
  { title: 'Help with documentation', text: 'Our team checks files before submission so cases move faster.' },
  { title: 'Local support in Pune', text: 'Reach our Akurdi office or WhatsApp us whenever you need help on a case.' },
]
