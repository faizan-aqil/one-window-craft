import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Counter from '../components/Counter.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { FaHandshake, FaBolt, FaShieldAlt } from 'react-icons/fa'

const values = [
  { icon: FaHandshake, title: 'One partner', text: 'Store setup, automation, recovery and brand scaling handled by one team.' },
  { icon: FaBolt, title: 'Work faster', text: 'We replace repeated manual tasks with reliable workflows.' },
  { icon: FaShieldAlt, title: 'Honest advice', text: 'We tell you what is realistic, especially with account issues.' },
]

export default function About() {
  usePageTitle('About')
  const { stats, about, pages } = useSite()
  const highlights = (about?.highlights?.length ? about.highlights : values).map((v, i) => ({
    icon: values[i % values.length].icon,
    title: v.title,
    text: v.description ?? v.text,
  }))
  return (
    <>
      <PageHero art="team" eyebrow={about?.eyebrow || 'About us'} title={about?.title || 'Your one window for marketplace growth'} text={about?.description || 'One Window Craft helps sellers create, automate and grow their businesses on the world’s biggest marketplaces.'} />

      <section className="section-wrap grid grid-cols-2 gap-12 max-md:grid-cols-1">
        <div data-reveal>
          <h2 className="mt-0 text-2xl font-extrabold text-navy">{pages.about.whoTitle}</h2>
          {pages.about.paragraphs.map((para, i) => (
            <p key={i} className="text-[15px] leading-[1.8] text-muted">{para}</p>
          ))}
        </div>
        <div className="space-y-4">
          {highlights.map((v, i) => (
            <div key={`${v.title}-${i}`} className="card flex gap-4 p-5" data-reveal>
              <v.icon className="mt-1 shrink-0 text-2xl text-brand" aria-hidden="true" />
              <div><h3 className="m-0 mb-1 text-[15px] font-extrabold text-navy">{v.title}</h3><p className="m-0 text-sm text-muted">{v.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#08245a] to-[#0a2d6c] text-white">
        <div className="mx-auto grid max-w-site grid-cols-4 px-[6%] py-8 max-md:grid-cols-2 max-md:gap-y-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <strong className="text-[34px] font-extrabold"><Counter value={s.value} suffix={s.suffix} /></strong>
              <p className="mb-0 mt-1 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner title={about?.cta?.title} text={about?.cta?.subtitle} buttonLabel={about?.cta?.buttonLabel} buttonHref={about?.cta?.buttonHref} />
    </>
  )
}
