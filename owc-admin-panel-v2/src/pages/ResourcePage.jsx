import { useCallback, useEffect, useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, Search, Loader2, GripVertical } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import {
  PageHeader,
  Modal,
  ConfirmDialog,
  Field,
  EmptyState,
  Spinner,
  StatusBadge,
  Toggle,
} from '../components/ui'

/**
 * Generic CRUD page driven by a field schema.
 * Each field: { name, label, type, required, hint, options, placeholder, full, rows }
 * types: text | textarea | number | select | toggle | list | date | email
 */
export default function ResourcePage({ resource, config }) {
  const toast = useToast()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null) // null | {} (new) | item
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.resource(resource).list()
      setItems(res.items || [])
    } catch (err) {
      toast.error(err.message || 'Failed to load items')
    } finally {
      setLoading(false)
    }
  }, [resource, toast])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((item) =>
      Object.values(item).some((v) => String(v ?? '').toLowerCase().includes(q)),
    )
  }, [items, query])

  const openCreate = () => {
    const defaults = {}
    config.fields.forEach((f) => {
      if (f.type === 'toggle') defaults[f.name] = f.default ?? false
      else if (f.type === 'list') defaults[f.name] = []
      else if (f.type === 'number') defaults[f.name] = f.default ?? 0
      else defaults[f.name] = f.default ?? ''
    })
    if (config.defaults) Object.assign(defaults, config.defaults)
    setForm(defaults)
    setErrors({})
    setEditing({})
  }

  const openEdit = (item) => {
    const next = {}
    config.fields.forEach((f) => {
      const v = item[f.name]
      if (f.type === 'list') next[f.name] = Array.isArray(v) ? v : []
      else if (f.type === 'toggle') next[f.name] = Boolean(v)
      else next[f.name] = v ?? ''
    })
    setForm(next)
    setErrors({})
    setEditing(item)
  }

  const closeModal = () => {
    if (saving) return
    setEditing(null)
  }

  const validate = () => {
    const errs = {}
    config.fields.forEach((f) => {
      if (f.required) {
        const v = form[f.name]
        if (f.type === 'list' ? !v || v.length === 0 : !String(v ?? '').trim()) {
          errs[f.name] = `${f.label} is required`
        }
      }
    })
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const save = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      const payload = { ...form }
      if (config.fields.some((f) => f.type === 'number')) {
        config.fields
          .filter((f) => f.type === 'number')
          .forEach((f) => {
            payload[f.name] = Number(payload[f.name]) || 0
          })
      }
      if (editing && editing._id) {
        await api.resource(resource).update(editing._id, payload)
        toast.success(`${config.singular} updated`)
      } else {
        await api.resource(resource).create(payload)
        toast.success(`${config.singular} created`)
      }
      setEditing(null)
      await load()
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await api.resource(resource).remove(deleting._id)
      toast.success(`${config.singular} deleted`)
      setDeleting(null)
      await load()
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setDeleteLoading(false)
    }
  }

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  return (
    <div>
      <PageHeader
        eyebrow={config.eyebrow}
        title={config.title}
        description={config.description}
        actions={
          <button className="btn-primary" onClick={openCreate}>
            <Plus size={16} />
            Add {config.singular}
          </button>
        }
      />

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="relative min-w-[200px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60" />
            <input
              className="input pl-10"
              placeholder={`Search ${config.title.toLowerCase()}…`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <span className="text-xs font-bold text-muted">
            {filtered.length} of {items.length}
          </span>
        </div>

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <EmptyState
            title={items.length === 0 ? `No ${config.title.toLowerCase()} yet` : 'No matches found'}
            description={
              items.length === 0
                ? `Create your first ${config.singular.toLowerCase()} to get started.`
                : 'Try a different search term.'
            }
            action={
              items.length === 0 ? (
                <button className="btn-primary" onClick={openCreate}>
                  <Plus size={16} />
                  Add {config.singular}
                </button>
              ) : null
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-line bg-soft/60 text-[10px] font-extrabold uppercase tracking-wide text-muted">
                  {config.columns.map((c) => (
                    <th key={c.key} className="px-5 py-3">
                      {c.label}
                    </th>
                  ))}
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => (
                  <tr key={item._id} className="transition hover:bg-soft/50">
                    {config.columns.map((c) => (
                      <td key={c.key} className="px-5 py-3.5 align-middle">
                        {c.render ? (
                          c.render(item)
                        ) : c.key === 'status' ? (
                          <StatusBadge status={item.status} />
                        ) : (
                          <span className="line-clamp-2 text-sm font-semibold text-navy">
                            {String(item[c.key] ?? '—')}
                          </span>
                        )}
                      </td>
                    ))}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(item)}
                          className="rounded-lg p-2 text-muted transition hover:bg-brand/10 hover:text-brand"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setDeleting(item)}
                          className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={Boolean(editing)}
        onClose={closeModal}
        title={editing?._id ? `Edit ${config.singular}` : `Add ${config.singular}`}
        description={config.modalDescription}
        size="lg"
        footer={
          <>
            <button className="btn-outline" onClick={closeModal} disabled={saving}>
              Cancel
            </button>
            <button className="btn-primary" onClick={save} disabled={saving}>
              {saving && <Loader2 size={15} className="animate-spin" />}
              {saving ? 'Saving…' : editing?._id ? 'Save changes' : `Create ${config.singular}`}
            </button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {config.fields.map((f) => (
            <Field
              key={f.name}
              label={f.label}
              hint={f.hint}
              required={f.required}
              className={f.full ? 'sm:col-span-2' : ''}
            >
              {f.type === 'textarea' ? (
                <textarea
                  className="input min-h-[96px] resize-y"
                  rows={f.rows || 4}
                  placeholder={f.placeholder}
                  value={form[f.name] ?? ''}
                  onChange={(e) => setField(f.name, e.target.value)}
                />
              ) : f.type === 'select' ? (
                <select
                  className="input"
                  value={form[f.name] ?? ''}
                  onChange={(e) => setField(f.name, e.target.value)}
                >
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : f.type === 'toggle' ? (
                <div className="pt-1">
                  <Toggle
                    checked={Boolean(form[f.name])}
                    onChange={(v) => setField(f.name, v)}
                    label={f.toggleLabel || f.label}
                    description={f.toggleDescription}
                  />
                </div>
              ) : f.type === 'list' ? (
                <ListInput
                  value={form[f.name] || []}
                  onChange={(v) => setField(f.name, v)}
                  placeholder={f.placeholder || 'Type an item and press Enter'}
                />
              ) : (
                <input
                  className="input"
                  type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : f.type === 'email' ? 'email' : 'text'}
                  placeholder={f.placeholder}
                  value={form[f.name] ?? ''}
                  onChange={(e) => setField(f.name, e.target.value)}
                />
              )}
              {errors[f.name] && (
                <p className="mt-1 text-[11px] font-bold text-red-600">{errors[f.name]}</p>
              )}
            </Field>
          ))}
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => !deleteLoading && setDeleting(null)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
        title={`Delete ${config.singular.toLowerCase()}?`}
        message={`This will permanently remove "${deleting?.title || deleting?.name || deleting?.question || 'this item'}". This action cannot be undone.`}
      />
    </div>
  )
}

function ListInput({ value, onChange, placeholder }) {
  const [draft, setDraft] = useState('')

  const add = () => {
    const v = draft.trim()
    if (!v) return
    onChange([...value, v])
    setDraft('')
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          className="input"
          placeholder={placeholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
        />
        <button type="button" className="btn-outline shrink-0" onClick={add}>
          Add
        </button>
      </div>
      {value.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {value.map((item, i) => (
            <li
              key={`${item}-${i}`}
              className="flex items-center gap-2 rounded-lg border border-line bg-soft px-3 py-2 text-xs font-semibold text-navy"
            >
              <GripVertical size={14} className="text-muted/50" />
              <span className="flex-1">{item}</span>
              <button
                type="button"
                onClick={() => onChange(value.filter((_, idx) => idx !== i))}
                className="text-muted hover:text-red-600"
                aria-label="Remove"
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
