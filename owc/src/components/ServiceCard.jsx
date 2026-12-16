import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

export default function ServiceCard({ service }) {
  const Icon = service.icon
  return (
    <article data-tilt className="card card-hover flex min-h-[140px] gap-4 p-6" data-reveal>
      <Icon className="icon-pop mt-1 shrink-0 text-[34px] text-navy" aria-hidden="true" />
      <div>
        <h3 className="m-0 mb-2 text-sm font-extrabold">{service.title}</h3>
        <p className="mb-3 mt-0 text-[12px] leading-relaxed text-[#34496e]">{service.short}</p>
        <Link to={`/services/${service.slug}`} className="text-[11px] font-extrabold text-brand">
          Learn More <FaArrowRight className="ml-1 inline text-[9px] text-navy" />
        </Link>
      </div>
    </article>
  )
}
