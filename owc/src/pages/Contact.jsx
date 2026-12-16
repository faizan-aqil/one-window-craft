import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaEnvelope, FaClock, FaChevronDown, FaCheckCircle } from 'react-icons/fa'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import Logo from '../components/Logo.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { submitLead } from '../lib/api.js'

const initial = { website: '', firstName: '', lastName: '', countryCode: '+92', phone: '', email: '', marketplace: '', service: '', budget: '', start: '', message: '', consent: false }

const countryCodes = [['PK', '+92'], ['US', '+1'], ['UK', '+44'], ['AE', '+971'], ['SA', '+966'], ['IN', '+91'], ['AU', '+61'], ['CA', '+1']]
const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+', 'Not sure yet']
const starts = ['As soon as possible', 'Within 2 weeks', 'Within a month', 'Just exploring']

const label = 'mb-1.5 block text-[13px] font-bold text-[#111827]'
const field = 'w-full rounded-lg border border-[#c9d3e3] bg-white px-3.5 py-2.5 text-[13px] text-ink placeholder:text-[#8a97ad] focus:border-brand focus:outline-none'

function Select({ id, value, onChange, children, placeholder }) {
  return (
    <div className="relative">
      <select id={id} name={id} required value={value} onChange={onChange} className={`${field} h-[42px] appearance-none pr-9 ${value ? '' : 'text-[#8a97ad]'}`}>
        <option value="" disabled>{placeholder}</option>
        {children}
      </select>
      <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-muted" />
    </div>
  )
}

export default function Contact() {
  usePageTitle('Book a Free Call')
  const { services, marketplaces, pages, settings } = useSite()
  const contactEmail = settings?.contactEmail || 'hello@onewindowcraft.com'
  const t = pages.contact
  const [params] = useSearchParams()
  const plan = params.get('plan')
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitLead({ ...form, plan })
      setStatus('sent')
      setForm(initial)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero art="contact" eyebrow={t.eyebrow} title={t.title} text={t.text} />

      <section className="section-wrap !pt-10">
        <div className="mx-auto grid max-w-[1050px] grid-cols-[340px_1fr] overflow-hidden rounded-2xl border border-[#dfe5f0] bg-white shadow-[0_18px_45px_#09265c14] max-md:grid-cols-1" data-reveal>
          {/* left info panel */}
          <aside className="border-r border-[#e6ebf4] p-8 max-md:border-b max-md:border-r-0">
            <Logo className="h-[70px]" />
            <h2 className="mb-3 mt-6 text-[22px] font-extrabold text-[#111827]">{t.cardTitle}</h2>
            <p className="m-0 flex items-center gap-2 text-[13px] font-bold text-muted"><FaClock /> {t.duration}</p>
            <p className="mb-4 mt-6 text-[13px] leading-relaxed text-muted">{t.cardText1}</p>
            <p className="mb-6 mt-0 text-[13px] leading-relaxed text-muted">{t.cardText2}</p>
            <a href={`mailto:${contactEmail}`} className="inline-flex items-center gap-2 text-[13px] font-bold text-brand"><FaEnvelope /> {contactEmail}</a>
          </aside>

          {/* form */}
          <form onSubmit={onSubmit} className="space-y-4 p-8 max-md:p-6">
            {plan && <p className="m-0 inline-block rounded-full bg-[#fff1e2] px-3 py-1 text-xs font-extrabold text-brand">Selected plan: {plan}</p>}
            {status === 'sent' && <p role="status" className="m-0 flex items-center gap-2 rounded-lg bg-[#eaf8f1] p-3 text-sm font-bold text-[#1d7a52]"><FaCheckCircle /> {t.successMessage}</p>}
            {status === 'error' && <p role="alert" className="m-0 rounded-lg bg-[#fdecec] p-3 text-sm font-bold text-[#b42323]">Something went wrong. Please try again or email us directly.</p>}

            {/* honeypot: hidden from people, bots fill it in and the server drops the message */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={onChange} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
              <div><label className={label} htmlFor="firstName">First Name *</label><input id="firstName" name="firstName" className={field} placeholder="First Name" required autoComplete="given-name" value={form.firstName} onChange={onChange} /></div>
              <div><label className={label} htmlFor="lastName">Last Name *</label><input id="lastName" name="lastName" className={field} placeholder="Last Name" required autoComplete="family-name" value={form.lastName} onChange={onChange} /></div>
            </div>

            <div>
              <label className={label} htmlFor="phone">Phone *</label>
              <div className="flex overflow-hidden rounded-lg border border-[#c9d3e3] focus-within:border-brand">
                <select aria-label="Country code" name="countryCode" value={form.countryCode} onChange={onChange} className="h-[42px] border-r border-[#c9d3e3] bg-[#f7f9fd] px-2.5 text-[13px] font-bold text-ink focus:outline-none">
                  {countryCodes.map(([c, code]) => <option key={c} value={code}>{c} {code}</option>)}
                </select>
                <input id="phone" name="phone" type="tel" required placeholder="Phone" autoComplete="tel-national" value={form.phone} onChange={onChange} className="min-w-0 flex-1 px-3.5 text-[13px] placeholder:text-[#8a97ad] focus:outline-none" />
              </div>
            </div>

            <div>
              <label className={label} htmlFor="email">Email *</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#8a97ad]" />
                <input id="email" name="email" type="email" required placeholder="Email" autoComplete="email" value={form.email} onChange={onChange} className={`${field} pl-10`} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
              <div>
                <label className={label} htmlFor="marketplace">Which marketplace do you want to sell on? *</label>
                <Select id="marketplace" value={form.marketplace} onChange={onChange} placeholder="Select a marketplace">
                  {marketplaces.map((m) => <option key={m}>{m}</option>)}
                  <option>Multiple marketplaces</option>
                  <option>Not sure yet</option>
                </Select>
              </div>
              <div>
                <label className={label} htmlFor="service">What do you need help with? *</label>
                <Select id="service" value={form.service} onChange={onChange} placeholder="Select a service">
                  {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                </Select>
              </div>
            </div>

            <div>
              <label className={label} htmlFor="budget">How much capital are you ready to invest? *</label>
              <Select id="budget" value={form.budget} onChange={onChange} placeholder="Select a range">
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </Select>
            </div>

            <div>
              <label className={label} htmlFor="start">When are you planning to get started? *</label>
              <Select id="start" value={form.start} onChange={onChange} placeholder="Select a timeframe">
                {starts.map((b) => <option key={b}>{b}</option>)}
              </Select>
            </div>

            <div>
              <label className={label} htmlFor="message">Anything else we should know?</label>
              <textarea id="message" name="message" rows={3} className={`${field} resize-y`} placeholder="Optional" value={form.message} onChange={onChange} />
            </div>

            <label className="flex cursor-pointer gap-3 text-[13px] leading-snug text-[#111827]">
              <input type="checkbox" name="consent" required checked={form.consent} onChange={onChange} className="mt-0.5 h-4 w-4 shrink-0 accent-[#ff7900]" />
              I agree to the company’s terms and conditions and consent to receive updates and communications from One Window Craft.
            </label>

            <div className="flex justify-end">
              <button className="btn btn-primary !min-h-[46px]" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : t.submitLabel}</button>
            </div>
          </form>
        </div>
        <p className="mt-6 text-center text-xs text-muted">Prefer to look around first? <Link to="/services" className="font-bold text-brand">Browse our services</Link></p>
      </section>
    </>
  )
}
