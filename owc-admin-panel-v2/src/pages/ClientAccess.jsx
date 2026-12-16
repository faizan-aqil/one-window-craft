import { useCallback, useEffect, useState } from 'react'
import { KeyRound, Plus, Pencil, Trash2, Loader2 } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import { PageHeader, Modal, ConfirmDialog, Field, EmptyState, Spinner, Toggle } from '../components/ui'

const blank = { name: '', email: '', password: '', active: true }

/**
 * Owner-only: create / disable / reset the password of the client's login.
 * A client login only sees Blog, Pricing Plans and Contact Queries.
 */
export default function ClientAccess() {
  const toast = useToast()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null) // null | {} (new) | user
  const [form, setForm] = useState(blank)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.users.list()
      setItems(res.items || [])
    } catch (err) {
      toast.error(err.message || 'Failed to load client logins')
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    load()
  }, [load])

  const openCreate = () => {
    setForm(blank)
    setEditing({})
  }
  const openEdit = (u) => {
    setForm({ name: u.name, email: u.email, password: '', active: u.active !== false })
    setEditing(u)
  }

  const save = async () => {
    if (!form.email.trim()) return toast.error('Email is required')
    if (!editing?._id && form.password.length < 8) return toast.error('Password must be at least 8 characters')
    if (editing?._id && form.password && form.password.length < 8) return toast.error('Password must be at least 8 characters')
    setSaving(true)
    try {
      const payload = { name: form.name, email: form.email, active: form.active }
      if (form.password) payload.password = form.password
      if (editing?._id) {
        await api.users.update(editing._id, payload)
        toast.success('Client login updated')
      } else {
        await api.users.create(payload)
        toast.success('Client login created')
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
    setDeleteLoading(true)
    try {
      await api.users.remove(deleting._id)
      toast.success('Client login deleted')
      setDeleting(null)
      await load()
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Owner"
        title="Client Access"
        description="Logins you give to your client. They only see Blog Posts, Pricing Plans and Contact Queries. Everything else stays with you."
        actions={
          <button className="btn-primary" onClick={openCreate}>
            <Plus size={16} /> Add client login
          </button>
        }
      />

      <div className="card overflow-hidden">
        {loading ? (
          <Spinner />
        ) : items.length === 0 ? (
          <EmptyState
            icon={KeyRound}
            title="No client login yet"
            description="Create one with the client's Gmail and a password, then share the admin panel link."
            action={
              <button className="btn-primary" onClick={openCreate}>
                <Plus size={16} /> Add client login
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-line bg-soft/60 text-[10px] font-extrabold uppercase tracking-wide text-muted">
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Last login</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((u) => (
                  <tr key={u._id} className="transition hover:bg-soft/50">
                    <td className="px-5 py-3.5 text-sm font-semibold text-navy">{u.name}</td>
                    <td className="px-5 py-3.5 text-sm font-semibold text-navy">{u.email}</td>
                    <td className="px-5 py-3.5">
                      <span className={`badge ${u.active !== false ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                        {u.active !== false ? 'active' : 'disabled'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium text-muted">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(u)} className="rounded-lg p-2 text-muted transition hover:bg-brand/10 hover:text-brand" title="Edit / reset password">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => setDeleting(u)} className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600" title="Delete">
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
        onClose={() => !saving && setEditing(null)}
        title={editing?._id ? 'Edit client login' : 'Add client login'}
        description="The client signs in to this same admin panel with these details."
        footer={
          <>
            <button className="btn-outline" onClick={() => setEditing(null)} disabled={saving}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={saving}>
              {saving && <Loader2 size={15} className="animate-spin" />}
              {saving ? 'Saving…' : 'Save'}
            </button>
          </>
        }
      >
        <div className="grid gap-4">
          <Field label="Name">
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Client name" />
          </Field>
          <Field label="Email (Gmail)" required>
            <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="client@gmail.com" />
          </Field>
          <Field
            label={editing?._id ? 'New password' : 'Password'}
            required={!editing?._id}
            hint={editing?._id ? 'Leave empty to keep the current password.' : 'At least 8 characters.'}
          >
            <input className="input" type="text" autoComplete="off" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <Toggle checked={form.active} onChange={(v) => setForm({ ...form, active: v })} label="Login enabled" description="Turn off to block this client from signing in." />
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => !deleteLoading && setDeleting(null)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
        title="Delete client login?"
        message={`${deleting?.email || 'This login'} will no longer be able to sign in.`}
      />
    </div>
  )
}
