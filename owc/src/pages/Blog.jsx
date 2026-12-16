import { Link } from 'react-router-dom'
import { FaArrowRight, FaShieldAlt, FaCogs, FaTiktok, FaLightbulb } from 'react-icons/fa'
import CardVisual from '../components/CardVisual.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { useSite } from '../context/SiteContext.jsx'

const vis = { 'Account Health': [FaShieldAlt, 'sky'], Automation: [FaCogs, 'mint'], 'TikTok Shop': [FaTiktok, 'lilac'], Strategy: [FaLightbulb, 'peach'] }

export default function Blog() {
  usePageTitle('Blog')
  const { posts, pages } = useSite()
  return (
    <>
      <PageHero art="blog" eyebrow={pages.blog.eyebrow} title={pages.blog.title} text={pages.blog.text} />
      <div className="section-wrap grid grid-cols-3 gap-[18px] max-lg:grid-cols-2 max-md:grid-cols-1">
        {posts.map((p) => {
          const [Icon, tone] = vis[p.category] || [FaCogs, 'sky']
          return (
          <article key={p.slug} data-tilt className="card card-hover flex flex-col overflow-hidden" data-reveal>
            <CardVisual icon={Icon} tone={tone} className="h-[150px]" />
            <div className="flex flex-1 flex-col p-6"><small className="text-[10px] font-extrabold uppercase tracking-wide text-brand">{p.category} · {p.date}</small>
            <h2 className="my-3 text-base font-extrabold leading-snug text-navy">{p.title}</h2>
            <p className="m-0 mb-4 text-[13px] leading-relaxed text-muted">{p.excerpt}</p>
            <Link to={`/blog/${p.slug}`} className="mt-auto text-xs font-extrabold text-brand">Read article <FaArrowRight className="ml-1 inline text-[9px] text-navy" /></Link>
            </div>
          </article>
          )
        })}
      </div>
      <CtaBanner />
    </>
  )
}
