import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import CaseCard from '../components/CaseCard.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function CaseStudies() {
  usePageTitle('Case Studies')
  const { caseStudies, pages } = useSite()
  return (
    <>
      <PageHero art="growth" eyebrow={pages.caseStudies.eyebrow} title={pages.caseStudies.title} text={pages.caseStudies.text} />
      <div className="section-wrap grid grid-cols-2 gap-[18px] max-md:grid-cols-1">
        {caseStudies.map((c) => <CaseCard key={c.slug} study={c} />)}
      </div>
      <CtaBanner />
    </>
  )
}
