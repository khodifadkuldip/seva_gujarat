import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ServicesIndex from './pages/ServicesIndex'
import CategoryPage from './pages/CategoryPage'
import ServicePage from './pages/ServicePage'
import SchemesPage from './pages/SchemesPage'
import PortalsPage from './pages/PortalsPage'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'
import SearchResults from './pages/SearchResults'
import CalculatorPage from './pages/CalculatorPage'
import LifeEventsPage from './pages/LifeEventsPage'
import DisclaimerPage from './pages/DisclaimerPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import AllCategoriesPage from './pages/AllCategoriesPage'
import DocumentsPage from './pages/DocumentsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<ServicesIndex />} />
        <Route path="services/:categoryId" element={<CategoryPage />} />
        <Route path="service/:serviceId" element={<ServicePage />} />
        <Route path="categories" element={<AllCategoriesPage />} />
        <Route path="schemes" element={<SchemesPage />} />
        <Route path="portals" element={<PortalsPage />} />
        <Route path="blog" element={<BlogIndex />} />
        <Route path="blog/:postId" element={<BlogPost />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="calculators" element={<CalculatorPage />} />
        <Route path="life-events" element={<LifeEventsPage />} />
        <Route path="disclaimer" element={<DisclaimerPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
