import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import { CaseVisual } from '../components/CaseCard.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import NotFound from './NotFound.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function CaseStudyDetail() {
  const { slug } = useParams()
  const { caseStudies } = useSite()
  const study = caseStudies.find((c) => c.slug === slug)
  usePageTitle(study?.title)
  if (!study) return <NotFound />

  const blocks = [
    ['The challenge', study.challenge],
    ['Our solution', study.solution],
    ['The result', study.result],
  ]

  return (
    <>
      <PageHero art="growth" eyebrow={study.tag} title={study.title} text={study.summary} />
      <section className="section-wrap grid grid-cols-[1fr_1.2fr] gap-10 max-md:grid-cols-1">
        <div className="overflow-hidden rounded-[15px] border border-[#edf1f7]" data-reveal>
          <CaseVisual type={study.visual} className="min-h-[300px]" />
        </div>
        <div className="space-y-6">
          {blocks.map(([h, t]) => (
            <div key={h} data-reveal>
              <h2 className="m-0 mb-2 text-xl font-extrabold text-navy">{h}</h2>
              <p className="m-0 text-[15px] leading-[1.8] text-muted">{t}</p>
            </div>
          ))}
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-extrabold text-brand"><FaArrowLeft className="text-xs" /> All case studies</Link>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
