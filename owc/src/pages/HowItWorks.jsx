import { FaSearch, FaPencilRuler, FaCogs, FaChartLine } from 'react-icons/fa'
import FaqList from '../components/FaqList.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { useSite } from '../context/SiteContext.jsx'

const icons = [FaSearch, FaPencilRuler, FaCogs, FaChartLine]

export default function HowItWorks() {
  usePageTitle('How It Works')
  const { steps, howItWorks, pages } = useSite()
  const items = howItWorks?.highlights?.length
    ? howItWorks.highlights.map((h) => ({ title: h.title, text: h.description, detail: h.description }))
    : steps

  return (
    <>
      <PageHero art="process" eyebrow={howItWorks?.eyebrow || 'A clear path forward'} title={howItWorks?.title || 'How we make it happen'} text={howItWorks?.description || 'Four simple steps from first call to steady growth.'} />

      <section className="section-wrap">
        <div className="mx-auto max-w-3xl space-y-5">
          {items.map((s, i) => {
            const Icon = icons[i % icons.length]
            return (
              <article key={s.title} className="card flex gap-5 p-6" data-reveal>
                <div className={`grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full bg-[#eaf1ff] text-3xl ${i === 1 ? 'text-brand' : 'text-navy'}`}><Icon /></div>
                <div>
                  <h2 className="m-0 mb-1 text-lg font-extrabold text-navy">{i + 1}. {s.title}</h2>
                  <p className="m-0 mb-1 text-sm font-bold text-ink">{s.text}</p>
                  <p className="m-0 text-sm leading-relaxed text-muted">{s.detail}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#f7f9fd]">
        <div className="section-wrap">
          <SectionHeading eyebrow={pages.howItWorks.faqEyebrow} title={pages.howItWorks.faqTitle} />
          <div className="mt-8"><FaqList /></div>
        </div>
      </section>
      <CtaBanner title={howItWorks?.cta?.title} text={howItWorks?.cta?.subtitle} buttonLabel={howItWorks?.cta?.buttonLabel} buttonHref={howItWorks?.cta?.buttonHref} />
    </>
  )
}
