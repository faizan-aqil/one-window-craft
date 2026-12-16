import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function Services() {
  usePageTitle('Services')
  const { services, pages } = useSite()
  const groups = [...new Set(services.map((s) => s.group))]

  return (
    <>
      <PageHero eyebrow={pages.services.eyebrow} title={pages.services.title} text={pages.services.text} />
      <div className="section-wrap space-y-14">
        {groups.map((g) => (
          <section key={g}>
            <SectionHeading title={g} />
            <div className="mt-8 grid grid-cols-3 gap-[18px] max-lg:grid-cols-2 max-md:grid-cols-1">
              {services.filter((s) => s.group === g).map((s) => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </section>
        ))}
      </div>
      <CtaBanner />
    </>
  )
}
