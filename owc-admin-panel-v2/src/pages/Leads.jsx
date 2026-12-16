import { useCallback, useEffect, useMemo, useState } from 'react'
import { Search, Mail, Phone, Trash2, Loader2, Inbox, Eye } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import {
  PageHeader,
  Modal,
  ConfirmDialog,
  EmptyState,
  Spinner,
  StatusBadge,
  Field,
} from '../components/ui'

const STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
]

export default function Leads() {
  const toast = useToast()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [viewing, setViewing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [updating, setUpdating] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.resource('leads').list()
      setItems(res.items || [])
    } catch (err) {
      toast.error(err.message || 'Failed to load leads')
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items
      .filter((l) => (filter === 'all' ? true : l.status === filter))
      .filter((l) =>
        !q
          ? true
          : [l.name, l.email, l.phone, l.plan, l.message].some((v) =>
              String(v ?? '').toLowerCase().includes(q),
            ),
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [items, query, filter])

  const changeStatus = async (lead, status) => {
    setUpdating(true)
    try {
      const res = await api.resource('leads').update(lead._id, { ...lead, status })
      setItems((list) => list.map((l) => (l._id === lead._id ? res.item : l)))
      setViewing((v) => (v && v._id === lead._id ? res.item : v))
      toast.success('Lead status updated')
    } catch (err) {
      toast.error(err.message || 'Update failed')
    } finally {
      setUpdating(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await api.resource('leads').remove(deleting._id)
      toast.success('Lead deleted')
      setDeleting(null)
      await load()
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setDeleteLoading(false)
    }
  }

  const counts = useMemo(
    () => ({
      all: items.length,
      new: items.filter((l) => l.status === 'new').length,
      contacted: items.filter((l) => l.status === 'contacted').length,
      closed: items.filter((l) => l.status === 'closed').length,
    }),
    [items],
  )

  return (
    <div>
      <PageHeader
        eyebrow="Business"
        title="Contact Queries"
        description="Contact form submissions from the website. Update their status as you follow up."

      />

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="relative min-w-[200px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60" />
            <input
              className="input pl-10"
              placeholder="Search by name, email, plan…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[{ value: 'all', label: 'All' }, ...STATUSES].map((s) => (
              <button
                key={s.value}
                onClick={() => setFilter(s.value)}
                className={`rounded-lg px-3 py-2 text-xs font-extrabold transition ${
                  filter === s.value
                    ? 'bg-brand text-white'
                    : 'bg-soft text-muted hover:text-navy'
                }`}
              >
                {s.label} ({counts[s.value]})
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title={items.length === 0 ? 'No leads yet' : 'No matching leads'}
            description={
              items.length === 0
                ? 'When visitors submit the contact form, their inquiries will appear here.'
                : 'Try a different search or filter.'
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-line bg-soft/60 text-[10px] font-extrabold uppercase tracking-wide text-muted">
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Contact</th>
                  <th className="px-5 py-3">Plan</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((lead) => (
                  <tr key={lead._id} className="transition hover:bg-soft/50">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-soft text-xs font-extrabold text-navy">
                          {(lead.name || '?').slice(0, 1).toUpperCase()}
                        </span>
                        <span className="text-sm font-extrabold text-navy">{lead.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-xs font-semibold text-navy">{lead.email}</p>
                      {lead.phone && <p className="text-xs font-medium text-muted">{lead.phone}</p>}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-bold text-muted">{lead.plan || '—'}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-medium text-muted">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setViewing(lead)}
                          className="rounded-lg p-2 text-muted transition hover:bg-brand/10 hover:text-brand"
                          title="View"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => setDeleting(lead)}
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
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title="Lead details"
        description={viewing ? new Date(viewing.createdAt).toLocaleString() : ''}
        footer={
          <button className="btn-outline" onClick={() => setViewing(null)}>
            Close
          </button>
        }
      >
        {viewing && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">Name</p>
                <p className="mt-1 text-sm font-extrabold text-navy">{viewing.name}</p>
              </div>
              <div className="rounded-xl border border-line p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">Plan</p>
                <p className="mt-1 text-sm font-extrabold text-navy">{viewing.plan || '—'}</p>
              </div>
              <div className="rounded-xl border border-line p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">Email</p>
                <a
                  href={`mailto:${viewing.email}`}
                  className="mt-1 flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  <Mail size={14} />
                  {viewing.email}
                </a>
              </div>
              <div className="rounded-xl border border-line p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">Phone</p>
                {viewing.phone ? (
                  <a
                    href={`tel:${viewing.phone}`}
                    className="mt-1 flex items-center gap-1.5 text-sm font-bold text-navy"
                  >
                    <Phone size={14} />
                    {viewing.phone}
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-bold text-muted">—</p>
                )}
              </div>
            </div>
            <div className="rounded-xl border border-line p-3.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">Message</p>
              <p className="mt-1.5 whitespace-pre-wrap text-sm font-medium leading-relaxed text-navy">
                {viewing.message || '—'}
              </p>
            </div>
            <Field label="Status">
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((s) => (
                    <button
                      key={s.value}
                      disabled={updating}
                      onClick={() => changeStatus(viewing, s.value)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
                        viewing.status === s.value
                          ? 'bg-brand text-white'
                          : 'bg-soft text-muted hover:text-navy'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

            </Field>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => !deleteLoading && setDeleting(null)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
        title="Delete lead?"
        message={`This will permanently remove the inquiry from "${deleting?.name || 'this lead'}".`}
      />
    </div>
  )
}
