import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaArrowRight, FaSearch, FaPencilRuler, FaCogs, FaChartLine, FaAmazon, FaEbay, FaEtsy, FaTiktok,
  FaShoppingCart, FaSearchDollar, FaWarehouse, FaHeadset, FaClipboardList, FaTags, FaCheckCircle,
  FaShieldAlt as FaShield,
} from 'react-icons/fa'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'
import usePageTitle from '../hooks/usePageTitle.js'
import HeroArt from '../components/HeroArt.jsx'
import Marquee from '../components/Marquee.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CardVisual from '../components/CardVisual.jsx'
import PhoneMock from '../components/PhoneMock.jsx'
import Pricing from '../components/Pricing.jsx'
import SuccessSlider from '../components/SuccessSlider.jsx'
import FaqList from '../components/FaqList.jsx'
import Counter from '../components/Counter.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { useSite } from '../context/SiteContext.jsx'

const stepIcons = [FaSearch, FaPencilRuler, FaCogs, FaChartLine]
const includedIcons = [FaSearchDollar, FaWarehouse, FaHeadset, FaChartLine, FaClipboardList, FaTags]
const tones = { 'amazon-automation': 'peach', 'walmart-automation': 'sky', 'ebay-automation': 'slate', 'etsy-automation': 'mint', 'tiktok-shop-automation': 'lilac' }
const brandOf = { 'amazon-automation': 'amazon', 'walmart-automation': 'walmart', 'ebay-automation': 'ebay', 'etsy-automation': 'etsy', 'tiktok-shop-automation': 'tiktok' }
const postVis = { 'Account Health': ['sky', FaShield], Automation: ['mint', FaCogs], 'TikTok Shop': ['lilac', FaTiktok], Strategy: ['peach', FaChartLine] }

export default function Home() {
  usePageTitle('')
  const { services, steps, stats, posts, included, home, pages } = useSite()
  const hp = pages.home
  const heroRef = useRef(null)
  const stepsRef = useRef(null)
  const markets = services.filter((s) => s.group === 'Marketplace Automation')
  const more = services.filter((s) => s.group !== 'Marketplace Automation')
  const hero = home?.hero
  const processSection = home?.process
  const whyNow = home?.whyNow

  // hero entrance + floating loop
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero-item]', { y: 30, opacity: 0, duration: 0.7, stagger: 0.12 })
        .from('.dashboard-window', { x: 60, opacity: 0, duration: 0.9 }, 0.2)
        .from('.floating-card, .brand-badge', { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' }, 0.7)
      gsap.to('.floating-card, .brand-badge', { y: -9, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.35, delay: 1.5 })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  // process connector line draws when the steps scroll into view
  const [lineOn, setLineOn] = useState(false)
  useEffect(() => {
    const el = stepsRef.current
    if (!el || !('IntersectionObserver' in window)) { setLineOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLineOn(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      {/* Hero */}
      <section id="home" ref={heroRef} className="hero-bg overflow-hidden">
        <div className="mx-auto grid min-h-[520px] max-w-site grid-cols-[1fr_1.08fr] items-center gap-8 px-[6.2%] pb-14 pt-12 max-md:grid-cols-1 max-md:gap-2 max-md:px-[7%] max-md:pb-5">
          <div>
            <p className="eyebrow" data-hero-item>{hero?.eyebrow || 'Create. Automate. Grow.'}</p>
            <h1 className="mb-4 mt-0 text-[clamp(42px,5.3vw,68px)] font-extrabold leading-[1.06] tracking-[-3.5px] text-navy max-md:tracking-[-2.5px]" data-hero-item>
              {hero?.titleLine1 || 'Build Smarter.'}<br />{hero?.titleLine2 || 'Work Faster.'}<br /><span className="text-brand">{hero?.titleHighlight || 'Grow Bigger.'}</span>
            </h1>
            <p className="mb-6 mt-0 max-w-[490px] text-[17px] font-semibold leading-relaxed max-md:text-[15px]" data-hero-item>
              {hero?.description || 'We create, automate and run your stores on Amazon, Walmart, eBay, Etsy and TikTok Shop, and help recover suspended accounts.'}
            </p>
            <div className="flex flex-wrap gap-3 max-[420px]:flex-col" data-hero-item>
              <Link to={hero?.primaryCta?.href || '/contact'} className="btn btn-primary">{hero?.primaryCta?.label || 'Let’s Get Started'} <FaArrowRight className="text-xs" /></Link>
              <Link to={hero?.secondaryCta?.href || '/services'} className="btn btn-outline">{hero?.secondaryCta?.label || 'Explore Services'} <FaArrowRight className="text-xs" /></Link>
            </div>
            <ul className="m-0 mt-7 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[12px] font-bold text-muted" data-hero-item>
              {(hero?.bullets?.length ? hero.bullets : ['No experience required', 'Done-for-you service', 'Dedicated account manager']).map((t) => (
                <li key={t} className="flex items-center gap-1.5"><FaCheckCircle className="text-brand" /> {t}</li>
              ))}
            </ul>
          </div>
          <HeroArt revenue={hero?.dashboard?.revenue} growth={hero?.dashboard?.growth} />
        </div>
      </section>

      <Marquee />

      {/* Process */}
      <section className="section-wrap !pb-[56px]" id="process">
        <SectionHeading eyebrow={processSection?.eyebrow || 'A clear path forward'} title={processSection?.title || 'How Our Done-For-You Process Works'} />
        <div ref={stepsRef} className="relative mt-12">
          <div className="absolute left-[12.5%] right-[12.5%] top-[41px] h-[3px] rounded bg-[#e3ebf8] max-md:hidden"><div className={`h-full origin-left rounded bg-brand transition-transform duration-[1600ms] ease-out ${lineOn ? 'scale-x-100' : 'scale-x-0'}`} /></div>
          <div className="relative grid grid-cols-4 gap-6 max-md:grid-cols-2 max-md:gap-y-10" data-stagger>
            {steps.map((s, i) => {
              const Icon = stepIcons[i]
              return (
                <article key={s.title} className="text-center">
                  <div className="relative mx-auto mb-4 grid h-[84px] w-[84px] place-items-center rounded-full border-[6px] border-white bg-gradient-to-br from-navy to-[#1b4a9c] text-3xl text-white shadow-[0_14px_30px_#09265c30]">
                    <Icon />
                    <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-brand text-xs font-extrabold">{i + 1}</span>
                  </div>
                  <h3 className="mb-1 mt-0 text-base font-extrabold">{s.title}</h3>
                  <p className="m-0 text-[13px] leading-relaxed text-[#263c65]">{s.detail}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Marketplace showcase */}
      <section className="bg-gradient-to-b from-[#f7f9fd] to-[#f2f6fc]" id="services">
        <div className="section-wrap">
          <SectionHeading eyebrow={hp.servicesSection.eyebrow} title={hp.servicesSection.title} intro={hp.servicesSection.intro} />
          <div className="mt-10 grid grid-cols-6 gap-5 max-md:grid-cols-1" data-stagger>
            {markets.map((s, i) => (
              <article key={s.slug} data-tilt className={`card card-hover overflow-hidden ${i < 3 ? 'col-span-2' : 'col-span-3'} max-md:col-span-1`}>
                <CardVisual icon={s.icon} brand={brandOf[s.slug] || s.slug.split('-')[0]} tone={tones[s.slug]} label={s.title.replace(' Automation', '')} delay={(i % 3) * 0.12} className="h-[190px]" />
                <div className="p-6">
                  <h3 className="m-0 mb-2 text-base font-extrabold text-navy">{s.title}</h3>
                  <p className="mb-4 mt-0 text-[13px] leading-relaxed text-[#34496e]">{s.short}</p>
                  <Link to={`/services/${s.slug}`} className="text-xs font-extrabold text-brand">Learn More <FaArrowRight className="ml-1 inline text-[9px] text-navy" /></Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-5 max-md:grid-cols-1" data-stagger>
            {more.map((s, i) => {
              const Icon = s.icon
              return (
                <Link key={s.slug} to={`/services/${s.slug}`} className="group flex gap-4 rounded-[15px] bg-gradient-to-br from-navy to-[#12388a] p-6 text-white transition hover:-translate-y-1">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-xl"><Icon /></span>
                  <div>
                    <h3 className="m-0 mb-1 text-[15px] font-extrabold">{s.title}</h3>
                    <p className="m-0 text-xs leading-relaxed text-[#cdd9f0]">{s.short}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Everything included */}
      <section className="section-wrap" id="included">
        <SectionHeading eyebrow={hp.includedSection.eyebrow} title={hp.includedSection.title} intro={hp.includedSection.intro} />
        <div className="mt-10 grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1" data-stagger>
          {included.map((f, i) => {
            const Icon = includedIcons[i % includedIcons.length]
            return (
              <article key={f.title} data-tilt className="card card-hover p-6 text-center">
                <span className="icon-pop mx-auto mb-4 grid h-[72px] w-[72px] place-items-center rounded-2xl bg-gradient-to-br from-[#eaf1ff] to-[#d6e4ff] text-3xl text-navy"><Icon /></span>
                <h3 className="m-0 mb-1.5 text-[15px] font-extrabold text-navy">{f.title}</h3>
                <p className="m-0 text-[13px] leading-relaxed text-muted">{f.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-br from-[#08245a] to-[#0a2d6c] text-white">
        <div className="mx-auto max-w-site px-[6%] py-10">
          <p className="mb-6 mt-0 text-center text-sm font-bold text-[#cdd9f0]">{hp.statsLabel}</p>
          <div className="grid grid-cols-4 max-md:grid-cols-2 max-md:gap-y-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center border-r border-[#8da0c4] px-2 text-center last:border-0 max-md:[&:nth-child(2)]:border-0">
                <strong className="text-[38px] font-extrabold leading-none"><Counter value={s.value} suffix={s.suffix} /></strong>
                <p className="mb-0 mt-2 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why ecommerce */}
      <section className="section-wrap grid grid-cols-2 items-center gap-10 max-md:grid-cols-1">
        <div data-reveal>
          <p className="eyebrow">{whyNow?.eyebrow || 'Why now'}</p>
          <h2 className="m-0 mb-4 text-[32px] font-extrabold leading-tight tracking-tight text-navy max-md:text-2xl">{whyNow?.title || 'Why eCommerce Is the Smartest Investment Right Now'}</h2>
          <p className="text-[15px] leading-[1.8] text-muted">{whyNow?.description || 'With low startup costs, an established marketplace customer base and an experienced team running operations, an automated online store has never been easier to own.'}</p>
          <ul className="my-5 list-none space-y-2.5 p-0">
            {(whyNow?.bullets?.length ? whyNow.bullets : ['We manage stores on every major marketplace', 'Listings and products optimised from day one', 'Dedicated manager for your account']).map((t) => (
              <li key={t} className="flex gap-2.5 text-sm font-bold text-ink"><FaCheckCircle className="mt-0.5 shrink-0 text-brand" /> {t}</li>
            ))}
          </ul>
          <Link to={whyNow?.cta?.href || '/contact'} className="btn btn-primary">{whyNow?.cta?.label || 'Get Started'} <FaArrowRight className="text-xs" /></Link>
        </div>
        <div data-reveal><PhoneMock /></div>
      </section>

      {/* Pricing */}
      <section className="section-wrap" id="pricing">
        <SectionHeading eyebrow={hp.pricingSection.eyebrow} title={hp.pricingSection.title} intro={hp.pricingSection.intro} />
        <Pricing />
      </section>

      {/* Success stories */}
      <section className="bg-[#f7f9fd]" id="work">
        <div className="section-wrap">
          <SectionHeading eyebrow={hp.storiesSection.eyebrow} title={hp.storiesSection.title} />
          <div className="mt-10"><SuccessSlider /></div>
          <div className="mt-8 text-center"><Link to="/case-studies" className="btn btn-outline">{hp.storiesSection.buttonLabel} <FaArrowRight className="text-xs" /></Link></div>
        </div>
      </section>

      {/* Blog */}
      <section className="section-wrap" id="insights">
        <SectionHeading eyebrow={hp.blogSection.eyebrow} title={hp.blogSection.title} />
        <div className="mt-10 grid grid-cols-3 gap-5 max-md:grid-cols-1" data-stagger>
          {posts.slice(0, 3).map((p) => {
            const [tone, Icon] = postVis[p.category] || ['sky', FaCogs]
            return (
              <article key={p.slug} data-tilt className="card card-hover overflow-hidden">
                <CardVisual icon={Icon} tone={tone} className="h-[150px]" />
                <div className="p-6">
                  <small className="text-[10px] font-extrabold uppercase tracking-wide text-brand">{p.category}</small>
                  <h3 className="my-2 text-[15px] font-extrabold leading-snug text-navy">{p.title}</h3>
                  <Link to={`/blog/${p.slug}`} className="text-xs font-extrabold text-brand">Read article <FaArrowRight className="ml-1 inline text-[9px] text-navy" /></Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f7f9fd]">
        <div className="section-wrap">
          <SectionHeading eyebrow={hp.faqSection.eyebrow} title={hp.faqSection.title} />
          <div className="mt-8"><FaqList /></div>
        </div>
      </section>

      <div className="pt-10"><CtaBanner /></div>
    </>
  )
}
