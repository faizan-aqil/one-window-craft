import { Link, useParams } from 'react-router-dom'
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import NotFound from './NotFound.jsx'
import { useSite } from '../context/SiteContext.jsx'

const artFor = { 'store-creation': 'store', 'account-reinstatement': 'shield', 'brand-scaling': 'growth' }

export default function ServiceDetail() {
  const { slug } = useParams()
  const { getService, services, steps, pages } = useSite()
  const t = pages.serviceDetail
  const service = getService(slug)
  usePageTitle(service?.title)
  if (!service) return <NotFound />
  const Icon = service.icon
  const related = services.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHero art={artFor[service.slug] || 'automation'} artIcon={service.icon} eyebrow={service.group} title={service.title} text={service.short}>
        <Link to="/contact" className="btn btn-primary mt-6">{t.buttonLabel} <FaArrowRight className="text-xs" /></Link>
      </PageHero>

      <section className="section-wrap grid grid-cols-[1.2fr_1fr] gap-12 max-md:grid-cols-1">
        <div data-reveal>
          <h2 className="mt-0 text-2xl font-extrabold text-navy">{t.overviewTitle}</h2>
          <p className="text-[15px] leading-[1.8] text-muted">{service.description}</p>
          <h3 className="mb-3 mt-8 text-lg font-extrabold text-navy">{t.howWeWorkTitle}</h3>
          <ol className="m-0 list-none space-y-3 p-0">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-3 text-sm text-muted">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eaf1ff] text-xs font-extrabold text-navy">{i + 1}</span>
                <span><b className="text-navy">{s.title}.</b> {s.detail}</span>
              </li>
            ))}
          </ol>
        </div>
        <aside className="card h-fit p-7" data-reveal>
          <Icon className="mb-4 text-4xl text-brand" aria-hidden="true" />
          <h3 className="mt-0 text-lg font-extrabold text-navy">{t.includedTitle}</h3>
          <ul className="m-0 list-none space-y-3 p-0">
            {service.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm font-semibold text-ink">
                <FaCheckCircle className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> {f}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="bg-[#f7f9fd]">
        <div className="section-wrap">
          <h2 className="mb-6 mt-0 text-2xl font-extrabold text-navy">{t.otherTitle}</h2>
          <div className="grid grid-cols-3 gap-[18px] max-lg:grid-cols-2 max-md:grid-cols-1">
            {related.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
