import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaYoutube, FaEnvelope, FaFacebookF, FaInstagram } from 'react-icons/fa'
import Logo from './Logo.jsx'
import { useSite } from '../context/SiteContext.jsx'

const links = [
  { to: '/services', label: 'Services' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/blog', label: 'Blog' },
]

const social = 'grid h-7 w-7 place-items-center rounded-full bg-white text-xs text-navy transition hover:bg-brand hover:text-white'

export default function Footer() {
  const { settings } = useSite()
  const socialLinks = settings?.social || {}
  const email = settings?.contactEmail || 'hello@onewindowcraft.com'
  return (
    <footer className="bg-gradient-to-br from-navy2 to-[#092c68] text-white">
      <div className="mx-auto flex min-h-[145px] max-w-site flex-wrap items-center justify-between gap-6 px-[6%] py-8 max-md:justify-center max-md:text-center">
        <Link to="/" className="shrink-0" aria-label="One Window Craft home">
          <span className="block w-fit rounded-xl bg-white p-2"><Logo className="h-[84px]" /></span>
        </Link>
        <nav className="flex flex-wrap items-center gap-y-2 max-lg:order-3 max-lg:w-full max-lg:justify-center" aria-label="Footer navigation">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="whitespace-nowrap border-r border-[#8293b2] px-[18px] text-[11px] transition last:border-0 hover:text-brand max-md:px-[10px]">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2.5">
          {socialLinks.facebook && <a href={socialLinks.facebook} aria-label="Facebook" className={social}><FaFacebookF /></a>}
          {socialLinks.instagram && <a href={socialLinks.instagram} aria-label="Instagram" className={social}><FaInstagram /></a>}
          <a href={socialLinks.linkedin || "#"} aria-label="LinkedIn" className={social}><FaLinkedinIn /></a>
          <a href={socialLinks.youtube || "#"} aria-label="YouTube" className={social}><FaYoutube /></a>
          <a href={`mailto:${email}`} aria-label="Email" className={social}><FaEnvelope /></a>
        </div>
        <p className="m-0 text-right text-[10px] leading-relaxed text-[#d1d9e8] max-md:w-full max-md:text-center">
          © {new Date().getFullYear()} One Window Craft.<br />All rights reserved.
        </p>
      </div>
    </footer>
  )
}
