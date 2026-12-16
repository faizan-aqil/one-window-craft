import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Briefcase,
  Newspaper,
  Inbox,
  FolderKanban,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { api } from '../lib/api'
import { PageHeader, Spinner, StatusBadge } from '../components/ui'

const QUICK_LINKS = [
  { to: '/home', label: 'Edit Home Page', desc: 'Hero, process, stats, CTA' },
  { to: '/services', label: 'Manage Services', desc: 'Add or edit service pages' },
  { to: '/blog', label: 'Write a Blog Post', desc: 'Publish articles' },
  { to: '/leads', label: 'Review Leads', desc: 'Contact form submissions' },
]

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    Promise.all([
      api.resource('services').list(),
      api.resource('blog').list(),
      api.resource('leads').list(),
      api.resource('case-studies').list(),
    ])
      .then(([services, blog, leads, cases]) => {
        if (!active) return
        setData({
          services: services.items,
          blog: blog.items,
          leads: leads.items,
          cases: cases.items,
        })
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  if (loading) return <Spinner label="Loading dashboard…" />

  const publishedServices = data.services.filter((s) => s.status === 'published').length
  const publishedPosts = data.blog.filter((b) => b.status === 'published').length
  const newLeads = data.leads.filter((l) => l.status === 'new').length
  const recentLeads = [...data.leads]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const stats = [
    {
      label: 'Services',
      value: data.services.length,
      sub: `${publishedServices} published`,
      icon: Briefcase,
      tone: 'bg-blue-50 text-blue-600',
      to: '/services',
    },
    {
      label: 'Blog Posts',
      value: data.blog.length,
      sub: `${publishedPosts} published`,
      icon: Newspaper,
      tone: 'bg-purple-50 text-purple-600',
      to: '/blog',
    },
    {
      label: 'Case Studies',
      value: data.cases.length,
      sub: 'Success stories',
      icon: FolderKanban,
      tone: 'bg-emerald-50 text-emerald-600',
      to: '/case-studies',
    },
    {
      label: 'New Leads',
      value: newLeads,
      sub: `${data.leads.length} total inquiries`,
      icon: Inbox,
      tone: 'bg-orange-50 text-brand',
      to: '/leads',
    },
  ]

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="A quick snapshot of your website content and incoming inquiries."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <Link key={s.label} to={s.to} className="card card-hover group p-5">
              <div className="flex items-start justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${s.tone}`}>
                  <Icon size={20} />
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-muted/40 transition group-hover:text-brand"
                />
              </div>
              <p className="mt-4 text-[30px] font-extrabold leading-none tracking-[-0.02em] text-navy">
                {s.value}
              </p>
              <p className="mt-1.5 text-sm font-extrabold text-navy">{s.label}</p>
              <p className="text-xs font-medium text-muted">{s.sub}</p>
            </Link>
          )
        })}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Recent leads */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <p className="eyebrow mb-0.5">Inquiries</p>
              <h2 className="text-base font-extrabold text-navy">Recent leads</h2>
            </div>
            <Link to="/leads" className="text-xs font-extrabold text-brand hover:underline">
              View all
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm font-medium text-muted">No leads yet.</p>
          ) : (
            <div className="divide-y divide-line">
              {recentLeads.map((lead) => (
                <div key={lead._id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft text-xs font-extrabold text-navy">
                    {(lead.name || '?').slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-navy">{lead.name}</p>
                    <p className="truncate text-xs font-medium text-muted">
                      {lead.email}
                      {lead.plan ? ` · ${lead.plan} plan` : ''}
                    </p>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="card p-5">
          <p className="eyebrow mb-0.5">Shortcuts</p>
          <h2 className="mb-4 text-base font-extrabold text-navy">Quick actions</h2>
          <div className="space-y-2">
            {QUICK_LINKS.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 transition hover:border-brand/40 hover:bg-soft"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand/10 text-brand">
                  <TrendingUp size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold text-navy">{q.label}</span>
                  <span className="block text-xs font-medium text-muted">{q.desc}</span>
                </span>
                <ArrowUpRight size={16} className="text-muted/50" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { icon: CheckCircle2, title: 'Content synced', text: 'All sections load from the API layer.' },
          { icon: Clock, title: 'Auto-save ready', text: 'Forms validate before sending to backend.' },
          { icon: TrendingUp, title: 'MERN ready', text: 'REST endpoints mapped in src/lib/api.js.' },
        ].map((c) => {
          const Icon = c.icon
          return (
            <div key={c.title} className="card flex items-start gap-3 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-soft text-brand">
                <Icon size={17} />
              </span>
              <div>
                <p className="text-sm font-extrabold text-navy">{c.title}</p>
                <p className="text-xs font-medium text-muted">{c.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
