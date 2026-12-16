import { useEffect, useState } from 'react'
import { Loader2, Save, Plus, Trash2, RotateCcw } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import { PageHeader, Field, Spinner, Toggle } from '../components/ui'

function SectionCard({ eyebrow, title, description, children }) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5">
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <h2 className="text-base font-extrabold text-navy">{title}</h2>
        {description && <p className="mt-1 text-xs font-medium text-muted">{description}</p>}
      </div>
      {children}
    </section>
  )
}

export default function HomeEditor() {
  const toast = useToast()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    let active = true
    api.content
      .get('home')
      .then((res) => active && setData(res.data))
      .catch((err) => toast.error(err.message || 'Failed to load home content'))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [toast])

  const update = (path, value) => {
    setData((prev) => {
      const next = structuredClone(prev)
      const keys = path.split('.')
      let ref = next
      for (let i = 0; i < keys.length - 1; i++) ref = ref[keys[i]]
      ref[keys[keys.length - 1]] = value
      return next
    })
    setDirty(true)
  }

  const save = async () => {
    setSaving(true)
    try {
      const res = await api.content.update('home', data)
      setData(res.data)
      setDirty(false)
      toast.success('Home page content saved')
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner label="Loading home content…" />
  if (!data) return null

  const { hero, process, stats, whyNow, ctaBanner, marketplaces } = data

  return (
    <div>
      <PageHeader
        eyebrow="Website Content"
        title="Home Page"
        description="Edit the hero, process steps, stats, marketplaces and call-to-action sections shown on the homepage."
        actions={
          <>
            {dirty && (
              <span className="text-xs font-bold text-amber-600">Unsaved changes</span>
            )}
            <button className="btn-primary" onClick={save} disabled={saving || !dirty}>
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </>
        }
      />

      <div className="space-y-5">
        <SectionCard
          eyebrow="Hero"
          title="Hero section"
          description="The first thing visitors see at the top of the homepage."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Eyebrow text" className="sm:col-span-2">
              <input
                className="input"
                value={hero.eyebrow}
                onChange={(e) => update('hero.eyebrow', e.target.value)}
              />
            </Field>
            <Field label="Headline line 1">
              <input
                className="input"
                value={hero.titleLine1}
                onChange={(e) => update('hero.titleLine1', e.target.value)}
              />
            </Field>
            <Field label="Headline line 2">
              <input
                className="input"
                value={hero.titleLine2}
                onChange={(e) => update('hero.titleLine2', e.target.value)}
              />
            </Field>
            <Field label="Highlighted line (orange)" className="sm:col-span-2">
              <input
                className="input"
                value={hero.titleHighlight}
                onChange={(e) => update('hero.titleHighlight', e.target.value)}
              />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <textarea
                className="input min-h-[90px] resize-y"
                value={hero.description}
                onChange={(e) => update('hero.description', e.target.value)}
              />
            </Field>
            <Field label="Primary button label">
              <input
                className="input"
                value={hero.primaryCta.label}
                onChange={(e) => update('hero.primaryCta.label', e.target.value)}
              />
            </Field>
            <Field label="Primary button link">
              <input
                className="input"
                value={hero.primaryCta.href}
                onChange={(e) => update('hero.primaryCta.href', e.target.value)}
              />
            </Field>
            <Field label="Secondary button label">
              <input
                className="input"
                value={hero.secondaryCta.label}
                onChange={(e) => update('hero.secondaryCta.label', e.target.value)}
              />
            </Field>
            <Field label="Secondary button link">
              <input
                className="input"
                value={hero.secondaryCta.href}
                onChange={(e) => update('hero.secondaryCta.href', e.target.value)}
              />
            </Field>
            <Field label="Hero bullets" hint="One bullet per line" className="sm:col-span-2">
              <textarea
                className="input min-h-[80px] resize-y"
                value={hero.bullets.join('\n')}
                onChange={(e) =>
                  update(
                    'hero.bullets',
                    e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                  )
                }
              />
            </Field>
            <Field label="Dashboard revenue figure">
              <input
                className="input"
                value={hero.dashboard.revenue}
                onChange={(e) => update('hero.dashboard.revenue', e.target.value)}
              />
            </Field>
            <Field label="Dashboard growth figure">
              <input
                className="input"
                value={hero.dashboard.growth}
                onChange={(e) => update('hero.dashboard.growth', e.target.value)}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Marketplaces"
          title="Supported marketplaces"
          description="Shown in the scrolling strip below the hero."
        >
          <Field label="Marketplace names" hint="One per line">
            <textarea
              className="input min-h-[90px] resize-y"
              value={marketplaces.join('\n')}
              onChange={(e) =>
                update(
                  'marketplaces',
                  e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                )
              }
            />
          </Field>
        </SectionCard>

        <SectionCard
          eyebrow="Process"
          title="How it works"
          description="The numbered steps in the done-for-you process section."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Eyebrow">
              <input
                className="input"
                value={process.eyebrow}
                onChange={(e) => update('process.eyebrow', e.target.value)}
              />
            </Field>
            <Field label="Section title">
              <input
                className="input"
                value={process.title}
                onChange={(e) => update('process.title', e.target.value)}
              />
            </Field>
          </div>
          <div className="mt-4 space-y-3">
            {process.steps.map((step, i) => (
              <div key={i} className="rounded-xl border border-line bg-soft/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="badge bg-brand/10 text-brand">Step {step.number}</span>
                  <button
                    className="rounded-lg p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                    onClick={() =>
                      update(
                        'process.steps',
                        process.steps.filter((_, idx) => idx !== i),
                      )
                    }
                    title="Remove step"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
                  <Field label="Number">
                    <input
                      className="input"
                      value={step.number}
                      onChange={(e) => {
                        const next = [...process.steps]
                        next[i] = { ...next[i], number: e.target.value }
                        update('process.steps', next)
                      }}
                    />
                  </Field>
                  <Field label="Title">
                    <input
                      className="input"
                      value={step.title}
                      onChange={(e) => {
                        const next = [...process.steps]
                        next[i] = { ...next[i], title: e.target.value }
                        update('process.steps', next)
                      }}
                    />
                  </Field>
                  <Field label="Description" className="sm:col-span-2">
                    <textarea
                      className="input min-h-[70px] resize-y"
                      value={step.description}
                      onChange={(e) => {
                        const next = [...process.steps]
                        next[i] = { ...next[i], description: e.target.value }
                        update('process.steps', next)
                      }}
                    />
                  </Field>
                </div>
              </div>
            ))}
            <button
              className="btn-outline"
              onClick={() =>
                update('process.steps', [
                  ...process.steps,
                  {
                    number: String(process.steps.length + 1),
                    title: 'New step',
                    description: '',
                  },
                ])
              }
            >
              <Plus size={15} />
              Add step
            </button>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Stats"
          title="Results counters"
          description="The animated numbers shown in the results section."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-end gap-2 rounded-xl border border-line p-3">
                <Field label="Value" className="w-28 shrink-0">
                  <input
                    className="input"
                    value={stat.value}
                    onChange={(e) => {
                      const next = [...stats]
                      next[i] = { ...next[i], value: e.target.value }
                      update('stats', next)
                    }}
                  />
                </Field>
                <Field label="Label" className="flex-1">
                  <input
                    className="input"
                    value={stat.label}
                    onChange={(e) => {
                      const next = [...stats]
                      next[i] = { ...next[i], label: e.target.value }
                      update('stats', next)
                    }}
                  />
                </Field>
                <button
                  className="mb-0.5 rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
                  onClick={() => update('stats', stats.filter((_, idx) => idx !== i))}
                  title="Remove stat"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
          <button
            className="btn-outline mt-3"
            onClick={() => update('stats', [...stats, { value: '0+', label: 'New stat' }])}
          >
            <Plus size={15} />
            Add stat
          </button>
        </SectionCard>

        <SectionCard
          eyebrow="Why now"
          title="Why eCommerce section"
          description="The value proposition block with bullets and a call-to-action."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Eyebrow">
              <input
                className="input"
                value={whyNow.eyebrow}
                onChange={(e) => update('whyNow.eyebrow', e.target.value)}
              />
            </Field>
            <Field label="Title">
              <input
                className="input"
                value={whyNow.title}
                onChange={(e) => update('whyNow.title', e.target.value)}
              />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <textarea
                className="input min-h-[80px] resize-y"
                value={whyNow.description}
                onChange={(e) => update('whyNow.description', e.target.value)}
              />
            </Field>
            <Field label="Bullets" hint="One per line" className="sm:col-span-2">
              <textarea
                className="input min-h-[80px] resize-y"
                value={whyNow.bullets.join('\n')}
                onChange={(e) =>
                  update(
                    'whyNow.bullets',
                    e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                  )
                }
              />
            </Field>
            <Field label="Button label">
              <input
                className="input"
                value={whyNow.cta.label}
                onChange={(e) => update('whyNow.cta.label', e.target.value)}
              />
            </Field>
            <Field label="Button link">
              <input
                className="input"
                value={whyNow.cta.href}
                onChange={(e) => update('whyNow.cta.href', e.target.value)}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="CTA Banner"
          title="Bottom call-to-action banner"
          description="The orange banner near the bottom of the homepage."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" className="sm:col-span-2">
              <input
                className="input"
                value={ctaBanner.title}
                onChange={(e) => update('ctaBanner.title', e.target.value)}
              />
            </Field>
            <Field label="Subtitle" className="sm:col-span-2">
              <input
                className="input"
                value={ctaBanner.subtitle}
                onChange={(e) => update('ctaBanner.subtitle', e.target.value)}
              />
            </Field>
            <Field label="Button label">
              <input
                className="input"
                value={ctaBanner.buttonLabel}
                onChange={(e) => update('ctaBanner.buttonLabel', e.target.value)}
              />
            </Field>
            <Field label="Button link">
              <input
                className="input"
                value={ctaBanner.buttonHref}
                onChange={(e) => update('ctaBanner.buttonHref', e.target.value)}
              />
            </Field>
          </div>
        </SectionCard>
      </div>

      <div className="sticky bottom-4 mt-5 flex items-center justify-end gap-2 rounded-card border border-line bg-white/95 px-4 py-3 shadow-card-hover backdrop-blur">
        {dirty && <span className="mr-auto text-xs font-bold text-amber-600">Unsaved changes</span>}
        <button
          className="btn-outline"
          onClick={() => {
            setDirty(false)
            setLoading(true)
            api.content
              .get('home')
              .then((res) => setData(res.data))
              .finally(() => setLoading(false))
          }}
          disabled={saving}
        >
          <RotateCcw size={15} />
          Discard
        </button>
        <button className="btn-primary" onClick={save} disabled={saving || !dirty}>
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </div>
  )
}
