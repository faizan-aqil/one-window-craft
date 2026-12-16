import { useEffect, useState } from 'react'
import { Loader2, Save, Plus, Trash2, RotateCcw } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import { PageHeader, Field, Spinner } from '../components/ui'

/**
 * Owner-only editor for the headings / intro text of every public page.
 * Everything is stored in one "pages" content document (/api/content/pages).
 *
 * Field types: text | textarea | strings (list of paragraphs) | repeater (list of {title,text} cards)
 */
const HEADING = [
  { key: 'eyebrow', label: 'Small label (eyebrow)', type: 'text' },
  { key: 'title', label: 'Heading', type: 'text' },
]
const HERO = [...HEADING, { key: 'text', label: 'Intro text', type: 'textarea' }]
const SECTION = [...HEADING, { key: 'intro', label: 'Intro text', type: 'textarea' }]

const TABS = [
  {
    id: 'home',
    label: 'Home',
    groups: [
      { title: 'Services section', description: 'The block above the marketplace + service cards.', path: 'home.servicesSection', fields: SECTION },
      {
        title: '“Everything included” section',
        path: 'home.includedSection',
        fields: [
          ...SECTION,
          { key: 'items', label: 'Cards', type: 'repeater', addLabel: 'Add card', blank: { title: 'New card', text: '' } },
        ],
      },
      { title: 'Stats bar', path: 'home', fields: [{ key: 'statsLabel', label: 'Label above the numbers', type: 'text' }] },
      { title: 'Pricing section', description: 'Heading above the pricing cards. The cards themselves are under Pricing Plans.', path: 'home.pricingSection', fields: SECTION },
      {
        title: 'Success stories section',
        path: 'home.storiesSection',
        fields: [...HEADING, { key: 'buttonLabel', label: 'Button label', type: 'text' }],
      },
      { title: 'Blog section', path: 'home.blogSection', fields: HEADING },
      { title: 'FAQ section', path: 'home.faqSection', fields: HEADING },
    ],
  },
  { id: 'services', label: 'Services page', groups: [{ title: 'Page header', path: 'services', fields: HERO }] },
  {
    id: 'serviceDetail',
    label: 'Service detail',
    groups: [
      {
        title: 'Labels on every service detail page',
        path: 'serviceDetail',
        fields: [
          { key: 'overviewTitle', label: '“Overview” heading', type: 'text' },
          { key: 'howWeWorkTitle', label: '“How we work” heading', type: 'text' },
          { key: 'includedTitle', label: '“What’s included” heading', type: 'text' },
          { key: 'otherTitle', label: '“Other services” heading', type: 'text' },
          { key: 'buttonLabel', label: 'Button label', type: 'text' },
        ],
      },
    ],
  },
  { id: 'caseStudies', label: 'Case studies page', groups: [{ title: 'Page header', description: 'The projects themselves are under Case Studies.', path: 'caseStudies', fields: HERO }] },
  { id: 'blog', label: 'Blog page', groups: [{ title: 'Page header', path: 'blog', fields: HERO }] },
  {
    id: 'about',
    label: 'About page',
    groups: [
      {
        title: '“Who we are” block',
        description: 'The top header and highlight cards are under About Page in the sidebar.',
        path: 'about',
        fields: [
          { key: 'whoTitle', label: 'Heading', type: 'text' },
          { key: 'paragraphs', label: 'Paragraphs', type: 'strings', addLabel: 'Add paragraph' },
        ],
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact page',
    groups: [
      { title: 'Page header', path: 'contact', fields: HERO },
      {
        title: 'Info card & form',
        path: 'contact',
        fields: [
          { key: 'cardTitle', label: 'Card title', type: 'text' },
          { key: 'duration', label: 'Call length', type: 'text' },
          { key: 'cardText1', label: 'Card paragraph 1', type: 'textarea' },
          { key: 'cardText2', label: 'Card paragraph 2', type: 'textarea' },
          { key: 'submitLabel', label: 'Submit button label', type: 'text' },
          { key: 'successMessage', label: 'Message shown after sending', type: 'textarea' },
        ],
      },
    ],
  },
]

const getIn = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj)

function setIn(obj, path, value) {
  const next = structuredClone(obj)
  const keys = path.split('.')
  let ref = next
  for (let i = 0; i < keys.length - 1; i++) {
    if (ref[keys[i]] == null || typeof ref[keys[i]] !== 'object') ref[keys[i]] = {}
    ref = ref[keys[i]]
  }
  ref[keys[keys.length - 1]] = value
  return next
}

function Card({ title, description, children }) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-extrabold text-navy">{title}</h2>
        {description && <p className="mt-1 text-xs font-medium text-muted">{description}</p>}
      </div>
      {children}
    </section>
  )
}

function FieldInput({ field, value, onChange }) {
  if (field.type === 'textarea') {
    return <textarea className="input min-h-[84px] resize-y" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
  }
  if (field.type === 'strings') {
    const list = Array.isArray(value) ? value : []
    return (
      <div className="space-y-2">
        {list.map((p, i) => (
          <div key={i} className="flex items-start gap-2">
            <textarea
              className="input min-h-[84px] flex-1 resize-y"
              value={p}
              onChange={(e) => onChange(list.map((x, idx) => (idx === i ? e.target.value : x)))}
            />
            <button
              type="button"
              className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
              onClick={() => onChange(list.filter((_, idx) => idx !== i))}
              title="Remove"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        <button type="button" className="btn-outline" onClick={() => onChange([...list, ''])}>
          <Plus size={15} /> {field.addLabel || 'Add'}
        </button>
      </div>
    )
  }
  if (field.type === 'repeater') {
    const list = Array.isArray(value) ? value : []
    return (
      <div className="space-y-3">
        {list.map((item, i) => (
          <div key={i} className="flex items-end gap-2 rounded-xl border border-line p-3">
            <Field label="Title" className="w-48 shrink-0">
              <input
                className="input"
                value={item.title ?? ''}
                onChange={(e) => onChange(list.map((x, idx) => (idx === i ? { ...x, title: e.target.value } : x)))}
              />
            </Field>
            <Field label="Text" className="flex-1">
              <input
                className="input"
                value={item.text ?? ''}
                onChange={(e) => onChange(list.map((x, idx) => (idx === i ? { ...x, text: e.target.value } : x)))}
              />
            </Field>
            <button
              type="button"
              className="mb-0.5 rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
              onClick={() => onChange(list.filter((_, idx) => idx !== i))}
              title="Remove"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        <button type="button" className="btn-outline" onClick={() => onChange([...list, { ...(field.blank || {}) }])}>
          <Plus size={15} /> {field.addLabel || 'Add'}
        </button>
      </div>
    )
  }
  return <input className="input" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
}

export default function PageText() {
  const toast = useToast()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [tab, setTab] = useState(TABS[0].id)

  const load = () =>
    api.content
      .get('pages')
      .then((res) => {
        setData(res.data || {})
        setDirty(false)
      })
      .catch((err) => toast.error(err.message || 'Failed to load page text'))
      .finally(() => setLoading(false))

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const update = (path, value) => {
    setData((prev) => setIn(prev, path, value))
    setDirty(true)
  }

  const save = async () => {
    setSaving(true)
    try {
      const res = await api.content.update('pages', data)
      setData(res.data)
      setDirty(false)
      toast.success('Page headings saved')
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner label="Loading page text…" />
  if (!data) return null

  const active = TABS.find((t) => t.id === tab) || TABS[0]

  return (
    <div>
      <PageHeader
        eyebrow="Website Content"
        title="Page Headings"
        description="Change the headings, intro text and button labels shown on each page of the website."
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

      <div className="mb-5 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
              tab === t.id ? 'bg-brand text-white' : 'bg-white text-muted hover:text-navy'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {active.groups.map((g) => (
          <Card key={g.title} title={g.title} description={g.description}>
            <div className="grid gap-4">
              {g.fields.map((f) => (
                <Field key={f.key} label={f.label}>
                  <FieldInput
                    field={f}
                    value={getIn(data, `${g.path}.${f.key}`)}
                    onChange={(v) => update(`${g.path}.${f.key}`, v)}
                  />
                </Field>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="sticky bottom-4 mt-5 flex items-center justify-end gap-2 rounded-card border border-line bg-white/95 px-4 py-3 shadow-card-hover backdrop-blur">
        {dirty && <span className="mr-auto text-xs font-bold text-amber-600">Unsaved changes</span>}
        <button className="btn-outline" onClick={() => { setLoading(true); load() }} disabled={saving || !dirty}>
          <RotateCcw size={15} /> Discard
        </button>
        <button className="btn-primary" onClick={save} disabled={saving || !dirty}>
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </div>
  )
}
