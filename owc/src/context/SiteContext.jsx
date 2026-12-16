import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { fetchSite } from '../lib/api.js'
import { iconFor } from '../lib/icons.js'
import { pageText as fallbackPages } from '../data/pageText.js'
import { services as fallbackServices, marketplaces as fallbackMarketplaces } from '../data/services.js'
import {
  steps as fallbackSteps,
  stats as fallbackStats,
  caseStudies as fallbackCaseStudies,
  posts as fallbackPosts,
  faqs as fallbackFaqs,
  included as fallbackIncluded,
  successStories as fallbackSuccessStories,
  plans as fallbackPlans,
} from '../data/content.js'

const SiteContext = createContext(null)

// merge the owner's saved page text over the built-in defaults (arrays are replaced, objects merged)
function mergeDeep(base, over) {
  if (Array.isArray(over)) return over
  if (over && typeof over === 'object' && base && typeof base === 'object' && !Array.isArray(base)) {
    const out = { ...base }
    for (const k of Object.keys(over)) out[k] = mergeDeep(base[k], over[k])
    return out
  }
  return over === undefined || over === null || over === '' ? base : over
}

function normalizeService(s) {
  return {
    slug: s.slug,
    group: s.category || s.group || 'Services',
    title: s.title,
    icon: iconFor(s.icon),
    short: s.shortDescription || s.short || '',
    description: s.description || '',
    features: Array.isArray(s.features) ? s.features : [],
    price: s.price || '',
    featured: Boolean(s.featured),
    order: s.order ?? 0,
  }
}

function normalizePost(p) {
  return {
    slug: p.slug,
    date: p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      : p.date || '',
    category: p.category || 'General',
    title: p.title,
    excerpt: p.excerpt || '',
    body: Array.isArray(p.body)
      ? p.body
      : String(p.content || '')
          .split(/\n+/)
          .map((x) => x.trim())
          .filter(Boolean),
  }
}

function normalizeCaseStudy(c) {
  return {
    slug: c.slug,
    tag: c.platform || c.tag || '',
    title: c.title,
    summary: c.summary || '',
    challenge: c.challenge || c.summary || '',
    solution: c.solution || '',
    result: c.result || '',
    visual: c.visual || 'store',
    startingCapital: c.startingCapital || '',
    totalSales: c.totalSales || '',
    timeframe: c.timeframe || '',
  }
}

function normalizePlan(p) {
  return {
    name: p.name,
    price: p.price,
    note: p.tagline || p.note || '',
    badge: p.recommended ? 'Most Recommended' : '',
    suffix: p.priceSuffix || 'starting',
    ctaLabel: p.ctaLabel || 'Schedule Free Call',
    href: p.ctaHref || '',
    features: Array.isArray(p.features) ? p.features : [],
  }
}

export function SiteProvider({ children }) {
  const [site, setSite] = useState(null)

  useEffect(() => {
    let active = true
    fetchSite()
      .then((data) => active && setSite(data))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const value = useMemo(() => {
    const home = site?.home
    const services = site?.services?.length ? site.services.map(normalizeService) : fallbackServices
    const posts = site?.posts?.length ? site.posts.map(normalizePost) : fallbackPosts
    const caseStudies = site?.caseStudies?.length
      ? site.caseStudies.map(normalizeCaseStudy)
      : fallbackCaseStudies
    const faqs = site?.faqs?.length
      ? site.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : fallbackFaqs
    const plans = site?.pricing?.length ? site.pricing.map(normalizePlan) : fallbackPlans
    const steps = home?.process?.steps?.length
      ? home.process.steps.map((s) => ({
          title: s.title,
          text: s.description,
          detail: s.description,
        }))
      : fallbackSteps
    const stats = home?.stats?.length
      ? home.stats.map((s) => {
          const m = String(s.value || '').match(/^(\d+)(.*)$/)
          return { value: m ? Number(m[1]) : 0, suffix: m ? m[2] : '', label: s.label }
        })
      : fallbackStats
    const pages = mergeDeep(fallbackPages, site?.pages)
    const included = pages.home.includedSection.items?.length ? pages.home.includedSection.items : fallbackIncluded
    const marketplaces = home?.marketplaces?.length ? home.marketplaces : fallbackMarketplaces
    const successStories = site?.caseStudies?.length
      ? caseStudies.map((c) => ({
          title: c.title,
          text: c.summary,
          capital: c.startingCapital || '—',
          sales: c.totalSales || '—',
          time: c.timeframe || '—',
          platform: c.tag || 'Case study',
          points: [20, 32, 30, 48, 62, 80, 100],
        }))
      : fallbackSuccessStories

    return {
      loaded: Boolean(site),
      home,
      about: site?.about || null,
      howItWorks: site?.howItWorks || null,
      settings: site?.settings || null,
      services,
      posts,
      caseStudies,
      faqs,
      plans,
      steps,
      stats,
      marketplaces,
      included,
      pages,
      successStories,
      getService: (slug) => services.find((s) => s.slug === slug),
    }
  }, [site])

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used inside SiteProvider')
  return ctx
}
