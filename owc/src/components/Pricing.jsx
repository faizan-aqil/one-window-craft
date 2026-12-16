import { Link } from 'react-router-dom'
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa'
import { useSite } from '../context/SiteContext.jsx'

// "/contact" (or empty) -> contact form with this plan preselected; any other link is used as written
function PlanButton({ plan, className }) {
  const label = <>{plan.ctaLabel || 'Schedule Free Call'} <FaArrowRight className="text-xs" /></>
  const href = plan.href || '/contact'
  if (/^https?:\/\//i.test(href)) return <a href={href} className={className} target="_blank" rel="noreferrer">{label}</a>
  const to = href === '/contact' ? `/contact?plan=${encodeURIComponent(plan.name)}` : href
  return <Link to={to} className={className}>{label}</Link>
}

export default function Pricing() {
  const { plans } = useSite()
  return (
    <div className="mt-14 grid grid-cols-3 items-stretch gap-6 max-lg:grid-cols-1 max-lg:gap-10" data-stagger>
      {plans.map((p) => {
        const hot = !!p.badge
        return (
          <article key={p.name} className={`plan-card relative flex flex-col rounded-[22px] border-2 p-7 transition duration-200 hover:-translate-y-1 ${hot ? 'plan-hot' : ''} ${hot ? 'border-brand bg-gradient-to-b from-navy to-[#12388a] text-white shadow-[0_24px_50px_#09265c40] lg:scale-[1.04]' : 'border-line bg-white text-ink shadow-card'}`}>
            {hot && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1 text-[11px] font-extrabold text-white shadow-brand">{p.badge}</span>}
            <h3 className={`m-0 text-xl font-extrabold ${hot ? 'text-white' : 'text-navy'}`}>{p.name}</h3>
            <p className={`mb-5 mt-1 text-[13px] ${hot ? 'text-[#cdd9f0]' : 'text-muted'}`}>{p.note}</p>
            <div className={`mb-6 rounded-2xl border-2 py-4 text-center text-[40px] font-extrabold leading-none ${hot ? 'border-white/30 text-white' : 'border-[#ffd2a3] text-navy'}`}>{p.price}{p.suffix && <small className={`ml-1 text-xs font-bold ${hot ? 'text-[#cdd9f0]' : 'text-muted'}`}>{p.suffix}</small>}</div>
            <ul className="m-0 mb-7 flex-1 list-none space-y-3 p-0">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[13px] font-semibold"><FaCheckCircle className="mt-0.5 shrink-0 text-brand" /> {f}</li>
              ))}
            </ul>
            <PlanButton plan={p} className={`btn w-full ${hot ? 'btn-primary' : 'btn-outline'}`} />
          </article>
        )
      })}
    </div>
  )
}
