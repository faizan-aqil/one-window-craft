import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Home,
  Briefcase,
  FolderKanban,
  Newspaper,
  Tags,
  HelpCircle,
  MessageSquareQuote,
  Inbox,
  Settings,
  Type,
  KeyRound,
  UserCircle,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
} from 'lucide-react'
import Logo from './Logo.jsx'
import { useAuth } from '../context/AuthContext'

const ALL = ['superadmin', 'client']

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true, roles: ['superadmin'] },
  { section: 'Website Content', roles: ALL },
  { to: '/home', label: 'Home Page', icon: Home, roles: ['superadmin'] },
  { to: '/page-text', label: 'Page Headings', icon: Type, roles: ['superadmin'] },
  { to: '/about', label: 'About Page', icon: Home, roles: ['superadmin'] },
  { to: '/how-it-works', label: 'How It Works', icon: Home, roles: ['superadmin'] },
  { to: '/services', label: 'Services', icon: Briefcase, roles: ['superadmin'] },
  { to: '/case-studies', label: 'Case Studies', icon: FolderKanban, roles: ['superadmin'] },
  { to: '/blog', label: 'Blog Posts', icon: Newspaper, roles: ALL },
  { to: '/pricing', label: 'Pricing Plans', icon: Tags, roles: ALL },
  { to: '/faqs', label: 'FAQs', icon: HelpCircle, roles: ['superadmin'] },
  { to: '/testimonials', label: 'Testimonials', icon: MessageSquareQuote, roles: ['superadmin'] },
  { section: 'Business', roles: ALL },
  { to: '/leads', label: 'Contact Queries', icon: Inbox, roles: ALL },
  { section: 'Account', roles: ALL },
  { to: '/account', label: 'My Account', icon: UserCircle, roles: ALL },
  { section: 'Owner', roles: ['superadmin'] },
  { to: '/client-access', label: 'Client Access', icon: KeyRound, roles: ['superadmin'] },
  { to: '/settings', label: 'Settings', icon: Settings, roles: ['superadmin'] },
]

function SidebarContent({ onNavigate }) {
  const { user, logout, role, isSuperAdmin } = useAuth()
  const navigate = useNavigate()

  const navItems = NAV.filter((item) => (item.roles || []).includes(role))

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <Logo className="h-14" />
        <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[1.5px] text-brand">
          {isSuperAdmin ? 'Super Admin' : 'Client Panel'}
        </p>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {navItems.map((item, i) => {
          if (item.section) {
            return (
              <p
                key={`s-${i}`}
                className="px-3 pb-1 pt-4 text-[10px] font-extrabold uppercase tracking-[1.5px] text-muted/70"
              >
                {item.section}
              </p>
            )
          }
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-bold transition ${
                  isActive
                    ? 'bg-brand/10 text-brand'
                    : 'text-muted hover:bg-soft hover:text-navy'
                }`
              }
            >
              <Icon size={17} />
              <span className="flex-1">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-line p-3">
        <div className="mb-2 flex items-center gap-3 rounded-xl bg-soft px-3 py-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-xs font-extrabold text-white">
            {(user?.name || 'A').slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-extrabold text-navy">{user?.name || 'Admin'}</p>
            <p className="truncate text-[10px] font-semibold text-muted">{user?.email}</p>
            <span
              className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${
                isSuperAdmin ? 'bg-brand/10 text-brand' : 'bg-navy/10 text-navy'
              }`}
            >
              {isSuperAdmin ? 'Super Admin' : 'Client'}
            </span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-bold text-muted transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={17} />
          Sign out
        </button>
      </div>
    </div>
  )
}

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isSuperAdmin } = useAuth()
  const location = useLocation()
  const current = NAV.find((n) => n.to && (n.end ? location.pathname === n.to : location.pathname.startsWith(n.to)))

  return (
    <div className="flex min-h-screen bg-soft">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r border-line bg-white lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[270px] bg-white shadow-card-hover">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-muted hover:bg-soft"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur sm:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-navy hover:bg-soft lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div className="flex min-w-0 items-center gap-1.5 text-sm font-bold text-muted">
            <span className="hidden sm:inline">{isSuperAdmin ? 'Super Admin' : 'Client'}</span>
            <ChevronRight size={14} className="hidden sm:inline" />
            <span className="truncate text-navy">{current?.label || 'Dashboard'}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://one-window-craft.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline btn-sm"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">View Website</span>
            </a>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
