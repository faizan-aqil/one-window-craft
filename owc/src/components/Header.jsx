import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaChevronDown, FaArrowRight } from 'react-icons/fa'
import Logo from './Logo.jsx'
import { useSite } from '../context/SiteContext.jsx'

const links = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/blog', label: 'Blog' },
]

const navClass = ({ isActive }) =>
  `whitespace-nowrap text-[13px] font-extrabold transition-colors hover:text-brand max-md:text-sm ${
    isActive ? 'text-brand' : 'text-navy'
  }`

export default function Header() {
  const { services } = useSite()
  const [open, setOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    setMobileServices(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-[96px] max-w-site items-center justify-between gap-8 px-[5.5%] max-md:h-[78px] max-lg:gap-4">
        <Link to="/" aria-label="One Window Craft home" className="shrink-0">
          <Logo className="h-[78px] max-md:h-[62px]" />
        </Link>

        {/* Desktop nav */}
        <nav className="ml-auto hidden items-center gap-8 md:flex max-lg:gap-4" aria-label="Main navigation">
          <div className="group relative">
            <NavLink to="/services" end className={navClass}>
              Services <FaChevronDown className="ml-1 inline text-[10px] text-brand" />
            </NavLink>
            <div className="invisible absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-line bg-white p-3 shadow-[0_18px_40px_#09265c1f]">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-bold text-navy transition hover:bg-pale hover:text-brand"
                  >
                    <s.icon className="text-base text-brand" />
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn btn-primary hidden !min-h-[45px] whitespace-nowrap !px-5 md:inline-flex max-lg:!px-3 max-lg:text-[11px]">
          Book a Free Call <FaArrowRight className="text-xs" />
        </Link>

        <button
          className="ml-auto text-2xl text-navy md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {/* Mobile nav */}
        {open && (
          <nav
            className="absolute left-0 right-0 top-[76px] flex max-h-[80vh] flex-col items-start gap-4 overflow-y-auto bg-white px-[6%] py-5 shadow-[0_12px_20px_#09265c18] md:hidden"
            aria-label="Mobile navigation"
          >
            <button
              className="flex w-full items-center justify-between text-sm font-extrabold text-navy"
              onClick={() => setMobileServices((v) => !v)}
              aria-expanded={mobileServices}
            >
              Services
              <FaChevronDown className={`text-xs text-brand transition ${mobileServices ? 'rotate-180' : ''}`} />
            </button>
            {mobileServices && (
              <div className="flex w-full flex-col gap-3 border-l-2 border-brand pl-4">
                <Link to="/services" className="text-sm font-bold text-navy">All services</Link>
                {services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="text-sm font-semibold text-muted">
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={navClass}>{l.label}</NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary w-full">Book a Free Call <FaArrowRight className="text-xs" /></Link>
          </nav>
        )}
      </div>
    </header>
  )
}
