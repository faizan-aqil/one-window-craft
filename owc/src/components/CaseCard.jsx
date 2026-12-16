import { Link } from 'react-router-dom'
import { FaArrowRight, FaShoppingCart, FaShieldAlt, FaStore } from 'react-icons/fa'
import CardVisual from './CardVisual.jsx'

export function CaseVisual({ type, className = 'min-h-[170px]' }) {
  if (type === 'chart') {
    return (
      <div className={`case-visual-one grid place-items-center overflow-hidden ${className}`}>
        <div className="case-screen">
          {[35, 60, 48, 78, 63, 95].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
        </div>
      </div>
    )
  }
  const map = { cart: [FaShoppingCart, 'slate'], shield: [FaShieldAlt, 'peach'], store: [FaStore, 'lilac'] }
  const [Icon, tone] = map[type] || map.store
  return <CardVisual icon={Icon} tone={tone} className={className} />
}

export default function CaseCard({ study }) {
  return (
    <article data-tilt className="card card-hover grid grid-cols-2 overflow-hidden max-[420px]:grid-cols-[.9fr_1.1fr]" data-reveal>
      <CaseVisual type={study.visual} />
      <div className="self-center p-5 max-md:p-4">
        <small className="text-[9px] font-extrabold uppercase tracking-wide text-brand">{study.tag}</small>
        <h3 className="my-2 text-[15px] font-extrabold leading-snug max-md:text-[13px]">{study.title}</h3>
        <p className="mb-3 mt-0 text-[11px] leading-relaxed text-[#53627c]">{study.summary}</p>
        <Link to={`/case-studies/${study.slug}`} className="text-[11px] font-extrabold text-brand">
          View Case Study <FaArrowRight className="ml-1 inline text-[9px] text-navy" />
        </Link>
      </div>
    </article>
  )
}
