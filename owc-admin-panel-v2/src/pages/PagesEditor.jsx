import { useEffect, useState } from 'react'
import { Loader2, Save, Plus, Trash2, RotateCcw } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import { PageHeader, Field, Spinner } from '../components/ui'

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

/**
 * Singleton page editor for the About and How It Works pages.
 * Content is stored under /api/content/about and /api/content/how-it-works.
 */
export default function PagesEditor({ section, config }) {
  const toast = useToast()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    api.content
      .get(section)
      .then((res) => active && setData(res.data))
      .catch((err) => toast.error(err.message || 'Failed to load content'))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [section, toast])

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
      const res = await api.content.update(section, data)
      setData(res.data)
      setDirty(false)
      toast.success(`${config.title} content saved`)
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const discard = () => {
    setLoading(true)
    api.content
      .get(section)
      .then((res) => {
        setData(res.data)
        setDirty(false)
      })
      .finally(() => setLoading(false))
  }

  if (loading) return <Spinner label={`Loading ${config.title.toLowerCase()} content…`} />
  if (!data) return null

  return (
    <div>
      <PageHeader
        eyebrow="Website Content"
        title={config.title}
        description={config.description}
        actions={
          <>
            {dirty && <span className="text-xs font-bold text-amber-600">Unsaved changes</span>}
            <button className="btn-primary" onClick={save} disabled={saving || !dirty}>
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </>
        }
      />

      <div className="space-y-5">
        <SectionCard eyebrow="Intro" title="Page header">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Eyebrow" className="sm:col-span-2">
              <input
                className="input"
                value={data.eyebrow}
                onChange={(e) => update('eyebrow', e.target.value)}
              />
            </Field>
            <Field label="Title" className="sm:col-span-2">
              <input
                className="input"
                value={data.title}
                onChange={(e) => update('title', e.target.value)}
              />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <textarea
                className="input min-h-[90px] resize-y"
                value={data.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Highlights"
          title="Key points"
          description="Short value points shown on the page."
        >
          <div className="space-y-3">
            {data.highlights.map((h, i) => (
              <div key={i} className="flex items-end gap-2 rounded-xl border border-line p-3">
                <Field label="Title" className="w-48 shrink-0">
                  <input
                    className="input"
                    value={h.title}
                    onChange={(e) => {
                      const next = [...data.highlights]
                      next[i] = { ...next[i], title: e.target.value }
                      update('highlights', next)
                    }}
                  />
                </Field>
                <Field label="Description" className="flex-1">
                  <input
                    className="input"
                    value={h.description}
                    onChange={(e) => {
                      const next = [...data.highlights]
                      next[i] = { ...next[i], description: e.target.value }
                      update('highlights', next)
                    }}
                  />
                </Field>
                <button
                  className="mb-0.5 rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
                  onClick={() => update('highlights', data.highlights.filter((_, idx) => idx !== i))}
                  title="Remove"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <button
              className="btn-outline"
              onClick={() =>
                update('highlights', [...data.highlights, { title: 'New point', description: '' }])
              }
            >
              <Plus size={15} />
              Add highlight
            </button>
          </div>
        </SectionCard>

        <SectionCard eyebrow="Call to action" title="Bottom CTA">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" className="sm:col-span-2">
              <input
                className="input"
                value={data.cta.title}
                onChange={(e) => update('cta.title', e.target.value)}
              />
            </Field>
            <Field label="Subtitle" className="sm:col-span-2">
              <input
                className="input"
                value={data.cta.subtitle}
                onChange={(e) => update('cta.subtitle', e.target.value)}
              />
            </Field>
            <Field label="Button label">
              <input
                className="input"
                value={data.cta.buttonLabel}
                onChange={(e) => update('cta.buttonLabel', e.target.value)}
              />
            </Field>
            <Field label="Button link">
              <input
                className="input"
                value={data.cta.buttonHref}
                onChange={(e) => update('cta.buttonHref', e.target.value)}
              />
            </Field>
          </div>
        </SectionCard>
      </div>

      <div className="sticky bottom-4 mt-5 flex items-center justify-end gap-2 rounded-card border border-line bg-white/95 px-4 py-3 shadow-card-hover backdrop-blur">
        {dirty && <span className="mr-auto text-xs font-bold text-amber-600">Unsaved changes</span>}
        <button className="btn-outline" onClick={discard} disabled={saving}>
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
