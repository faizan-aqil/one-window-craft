import { Content, resources } from '../models/index.js'
import { isEmail } from '../utils/helpers.js'
import { notifyNewLead } from '../services/mailer.js'

const published = (name) => resources[name].Model.find({ status: 'published' }).sort(resources[name].sort)

async function section(name) {
  const doc = await Content.findOne({ section: name })
  return doc?.data ?? null
}

// only these settings are public; nothing else from the settings document ever leaves the server
const publicSettings = (s) =>
  s && {
    siteName: s.siteName,
    tagline: s.tagline,
    siteUrl: s.siteUrl,
    contactEmail: s.contactEmail,
    contactPhone: s.contactPhone,
    address: s.address,
    social: s.social,
    seo: s.seo,
  }

export async function getSite(_req, res) {
  const [home, about, howItWorks, settings, pages, services, caseStudies, posts, pricing, faqs, testimonials] =
    await Promise.all([
      section('home'),
      section('about'),
      section('how-it-works'),
      section('settings'),
      section('pages'),
      published('services'),
      published('case-studies'),
      published('blog'),
      published('pricing'),
      published('faqs'),
      published('testimonials'),
    ])
  res.set('Cache-Control', 'no-cache')
  res.json({ home, about, howItWorks, pages, settings: publicSettings(settings), services, caseStudies, posts, pricing, faqs, testimonials })
}

export const getSettings = async (_req, res) => res.json({ data: publicSettings(await section('settings')) })
export const getHome = async (_req, res) => res.json({ data: await section('home') })
export const getServices = async (_req, res) => res.json({ items: await published('services') })
export const getCaseStudies = async (_req, res) => res.json({ items: await published('case-studies') })
export const getPosts = async (_req, res) => res.json({ items: await published('blog') })

export async function getPage(req, res) {
  if (!['about', 'how-it-works', 'pages'].includes(req.params.name)) {
    return res.status(404).json({ message: 'Unknown page' })
  }
  res.json({ data: await section(req.params.name) })
}

const clip = (v, n) => String(v ?? '').trim().slice(0, n)

// Contact form on the website -> saved as a lead the owner and client can see in the admin panel
export async function createLead(req, res) {
  const b = req.body || {}
  if (b.website) return res.status(201).json({ item: { ok: true } }) // honeypot: bots fill the hidden field

  const name = clip([b.firstName, b.lastName].filter(Boolean).join(' ') || b.name, 120)
  const email = clip(b.email, 160)
  if (!name) return res.status(400).json({ message: 'Name is required' })
  if (!isEmail(email)) return res.status(400).json({ message: 'A valid email is required' })

  const lead = await resources.leads.Model.create({
    name,
    email,
    phone: clip([b.countryCode, b.phone].filter(Boolean).join(' '), 60),
    plan: clip(b.plan, 80),
    marketplace: clip(b.marketplace, 80),
    service: clip(b.service, 160),
    budget: clip(b.budget, 80),
    start: clip(b.start, 80),
    message: clip(b.message, 3000),
    status: 'new',
  })
  notifyNewLead(lead) // fire and forget
  res.status(201).json({ item: lead })
}
