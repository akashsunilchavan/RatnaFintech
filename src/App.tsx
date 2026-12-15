import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import LoanDetail from './pages/LoanDetail'
import EmiPage from './pages/EmiPage'
import Eligibility from './pages/Eligibility'
import Offers from './pages/Offers'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import ContactPage from './pages/ContactPage'
import Apply from './pages/Apply'
import Partner from './pages/Partner'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="loans" element={<Products />} />
        <Route path="loans/:id" element={<LoanDetail />} />
        <Route path="emi-calculator" element={<EmiPage />} />
        <Route path="eligibility-calculator" element={<Eligibility />} />
        <Route path="offers" element={<Offers />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="apply" element={<Apply />} />
        <Route path="partner" element={<Partner />} />
        <Route path="privacy-policy" element={<Legal kind="privacy" />} />
        <Route path="terms" element={<Legal kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
