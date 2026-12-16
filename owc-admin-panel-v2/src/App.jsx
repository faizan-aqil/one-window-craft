import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import HomeEditor from './pages/HomeEditor'
import PagesEditor from './pages/PagesEditor'
import ResourcePage from './pages/ResourcePage'
import Leads from './pages/Leads'
import Settings from './pages/Settings'
import PageText from './pages/PageText'
import ClientAccess from './pages/ClientAccess'
import Account from './pages/Account'
import { Spinner } from './components/ui'

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-soft">
        <Spinner label="Checking session…" />
      </div>
    )
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-soft">
        <Spinner label="Loading…" />
      </div>
    )
  }
  if (isAuthenticated) return <Navigate to="/" replace />
  return children
}

// The owner (superadmin) gets the full panel; the client login is limited to Blog, Pricing Plans and Contact Queries.
function SuperAdminRoute() {
  const { isSuperAdmin, loading } = useAuth()
  const location = useLocation()
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-soft">
        <Spinner label="Loading…" />
      </div>
    )
  }
  if (!isSuperAdmin) return <Navigate to="/blog" replace state={{ from: location }} />
  return <Outlet />
}

function DashboardGate() {
  const { isSuperAdmin, loading } = useAuth()
  if (loading) return <Spinner label="Loading…" />
  return isSuperAdmin ? <Dashboard /> : <Navigate to="/blog" replace />
}

const STATUS_OPTIONS = [
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Draft' },
]

const SERVICE_ICONS = [
  { value: 'amazon', label: 'Amazon' },
  { value: 'walmart', label: 'Walmart' },
  { value: 'ebay', label: 'eBay' },
  { value: 'etsy', label: 'Etsy' },
  { value: 'tiktok', label: 'TikTok Shop' },
  { value: 'store', label: 'Store' },
  { value: 'shield', label: 'Shield (account recovery)' },
  { value: 'scale', label: 'Growth chart (brand scaling)' },
  { value: 'box', label: 'Box' },
]

const SERVICES_CONFIG = {
  eyebrow: 'Website Content',
  title: 'Services',
  singular: 'Service',
  description: 'Manage the service pages shown on the website — automation, store setup, recovery, brand scaling and more.',
  modalDescription: 'Content for the service detail page and service cards.',
  columns: [
    { key: 'title', label: 'Service' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true, placeholder: 'Amazon Automation' },
    { name: 'slug', label: 'Slug', type: 'text', hint: 'URL path, e.g. amazon-automation. Auto-generated if left blank.' },
    { name: 'category', label: 'Category', type: 'text', placeholder: 'Marketplace Automation', hint: 'Services with the same category are grouped together on the Services page.' },
    { name: 'icon', label: 'Icon', type: 'select', options: SERVICE_ICONS, default: 'box' },
    { name: 'price', label: 'Starting price', type: 'text', placeholder: 'From $349' },
    { name: 'shortDescription', label: 'Short description', type: 'textarea', required: true, full: true, rows: 2 },
    { name: 'description', label: 'Full description', type: 'textarea', full: true, rows: 4 },
    { name: 'features', label: 'Features', type: 'list', full: true, placeholder: 'Add a feature and press Enter' },
    { name: 'order', label: 'Display order', type: 'number', default: 1 },
    { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS, default: 'published' },
    { name: 'featured', label: 'Featured', type: 'toggle', toggleLabel: 'Show on homepage', default: false },
  ],
}

const CASE_STUDIES_CONFIG = {
  eyebrow: 'Website Content',
  title: 'Case Studies',
  singular: 'Case Study',
  description: 'Projects / client success stories shown on the case studies page and homepage.',
  modalDescription: 'Results and metrics for a client success story.',
  columns: [
    { key: 'title', label: 'Title' },
    { key: 'platform', label: 'Platform' },
    { key: 'timeframe', label: 'Timeframe' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true, full: true },
    { name: 'slug', label: 'Slug', type: 'text', hint: 'Auto-generated if left blank.' },
    { name: 'platform', label: 'Platform', type: 'text', placeholder: 'Amazon' },
    { name: 'summary', label: 'Summary', type: 'textarea', required: true, full: true, rows: 3 },
    { name: 'challenge', label: 'Challenge', type: 'textarea', full: true, rows: 2 },
    { name: 'solution', label: 'Solution', type: 'textarea', full: true, rows: 2 },
    { name: 'result', label: 'Result', type: 'textarea', full: true, rows: 2 },
    { name: 'startingCapital', label: 'Starting capital', type: 'text', placeholder: '$XX,000' },
    { name: 'totalSales', label: 'Total sales', type: 'text', placeholder: '$XXX,000+' },
    { name: 'timeframe', label: 'Timeframe', type: 'text', placeholder: '90 days' },
    { name: 'metricLabel', label: 'Metric label', type: 'text', placeholder: 'Sales growth' },
    { name: 'metricValue', label: 'Metric value', type: 'text', placeholder: '90 days' },
    { name: 'order', label: 'Display order', type: 'number', default: 1 },
    { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS, default: 'published' },
  ],
}

const BLOG_CONFIG = {
  eyebrow: 'Website Content',
  title: 'Blog Posts',
  singular: 'Blog Post',
  description: 'Write and publish articles shown on the blog and homepage.',
  modalDescription: 'Article content, category and publishing details.',
  columns: [
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
    { key: 'publishedAt', label: 'Published' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true, full: true },
    { name: 'slug', label: 'Slug', type: 'text', hint: 'Auto-generated if left blank.' },
    { name: 'category', label: 'Category', type: 'text', placeholder: 'Automation' },
    { name: 'excerpt', label: 'Excerpt', type: 'textarea', full: true, rows: 2 },
    { name: 'content', label: 'Content', type: 'textarea', required: true, full: true, rows: 8 },
    { name: 'author', label: 'Author', type: 'text', default: 'One Window Craft Team' },
    { name: 'readTime', label: 'Read time', type: 'text', placeholder: '5 min read' },
    { name: 'publishedAt', label: 'Publish date', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS, default: 'draft' },
  ],
}

const PRICING_CONFIG = {
  eyebrow: 'Website Content',
  title: 'Pricing Plans',
  singular: 'Plan',
  description: 'The package cards (name, price, features, button) shown in the pricing section of the homepage.',
  modalDescription: 'Plan name, price, features and call-to-action.',
  columns: [
    { key: 'name', label: 'Plan' },
    { key: 'price', label: 'Price' },
    { key: 'recommended', label: 'Recommended', render: (i) => (i.recommended ? 'Yes' : '—') },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'name', label: 'Plan name', type: 'text', required: true },
    { name: 'tagline', label: 'Tagline', type: 'text', placeholder: 'For sellers ready to scale' },
    { name: 'price', label: 'Price', type: 'text', required: true, placeholder: '$599' },
    { name: 'priceSuffix', label: 'Price suffix', type: 'text', placeholder: 'starting' },
    { name: 'features', label: 'Features', type: 'list', full: true, placeholder: 'Add a feature and press Enter' },
    { name: 'ctaLabel', label: 'Button label', type: 'text', default: 'Schedule Free Call' },
    { name: 'ctaHref', label: 'Button link', type: 'text', default: '/contact' },
    { name: 'order', label: 'Display order', type: 'number', default: 1 },
    { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS, default: 'published' },
    { name: 'recommended', label: 'Recommended', type: 'toggle', toggleLabel: 'Mark as most recommended', default: false },
  ],
}

const FAQS_CONFIG = {
  eyebrow: 'Website Content',
  title: 'FAQs',
  singular: 'FAQ',
  description: 'Frequently asked questions shown on the homepage and FAQ section.',
  modalDescription: 'A question and its answer.',
  columns: [
    { key: 'question', label: 'Question' },
    { key: 'order', label: 'Order' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'question', label: 'Question', type: 'text', required: true, full: true },
    { name: 'answer', label: 'Answer', type: 'textarea', required: true, full: true, rows: 4 },
    { name: 'order', label: 'Display order', type: 'number', default: 1 },
    { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS, default: 'published' },
  ],
}

const TESTIMONIALS_CONFIG = {
  eyebrow: 'Website Content',
  title: 'Testimonials',
  singular: 'Testimonial',
  description: 'Client reviews and quotes shown on the website.',
  modalDescription: 'Client name, role, quote and rating.',
  columns: [
    { key: 'name', label: 'Client' },
    { key: 'role', label: 'Role' },
    { key: 'rating', label: 'Rating' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'name', label: 'Client name', type: 'text', required: true },
    { name: 'role', label: 'Role / company', type: 'text' },
    { name: 'quote', label: 'Quote', type: 'textarea', required: true, full: true, rows: 3 },
    { name: 'rating', label: 'Rating (1–5)', type: 'number', default: 5 },
    { name: 'order', label: 'Display order', type: 'number', default: 1 },
    { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS, default: 'published' },
  ],
}

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <Login />
                </PublicOnlyRoute>
              }
            />
            <Route
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              {/* Available to super admins and clients */}
              <Route index element={<DashboardGate />} />
              <Route path="blog" element={<ResourcePage resource="blog" config={BLOG_CONFIG} />} />
              <Route path="pricing" element={<ResourcePage resource="pricing" config={PRICING_CONFIG} />} />
              <Route path="leads" element={<Leads />} />
              <Route path="account" element={<Account />} />

              {/* Super admin only */}
              <Route element={<SuperAdminRoute />}>
                <Route path="home" element={<HomeEditor />} />
                <Route path="page-text" element={<PageText />} />
                <Route path="client-access" element={<ClientAccess />} />
                <Route
                  path="about"
                  element={
                    <PagesEditor
                      section="about"
                      config={{
                        title: 'About Page',
                        description: 'Edit the About page header, highlights and call-to-action.',
                      }}
                    />
                  }
                />
                <Route
                  path="how-it-works"
                  element={
                    <PagesEditor
                      section="how-it-works"
                      config={{
                        title: 'How It Works Page',
                        description: 'Edit the How It Works page header, steps and call-to-action.',
                      }}
                    />
                  }
                />
                <Route path="services" element={<ResourcePage resource="services" config={SERVICES_CONFIG} />} />
                <Route
                  path="case-studies"
                  element={<ResourcePage resource="case-studies" config={CASE_STUDIES_CONFIG} />}
                />
                <Route path="faqs" element={<ResourcePage resource="faqs" config={FAQS_CONFIG} />} />
                <Route
                  path="testimonials"
                  element={<ResourcePage resource="testimonials" config={TESTIMONIALS_CONFIG} />}
                />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </HashRouter>
  )
}
