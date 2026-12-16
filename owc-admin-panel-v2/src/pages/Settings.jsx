import { useEffect, useState } from 'react'
import { Loader2, Save, Globe, Mail, Lock, Bell, Share2 } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../context/ToastContext'
import { PageHeader, Field, Spinner, Toggle } from '../components/ui'

const TABS = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'contact', label: 'Contact & Social', icon: Share2 },
  { id: 'seo', label: 'SEO', icon: Mail },
  { id: 'smtp', label: 'SMTP / Email', icon: Mail },
  { id: 'security', label: 'Security', icon: Lock },
]

export default function Settings() {
  const toast = useToast()
  const [tab, setTab] = useState('general')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    let active = true
    api.content
      .get('settings')
      .then((res) => active && setData(res.data))
      .catch((err) => toast.error(err.message || 'Failed to load settings'))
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
      const res = await api.content.update('settings', data)
      setData(res.data)
      setDirty(false)
      toast.success('Settings saved')
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner label="Loading settings…" />
  if (!data) return null

  return (
    <div>
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Site details, contact information, SEO defaults, SMTP email configuration and admin security."
        actions={
          tab !== 'security' ? (
            <button className="btn-primary" onClick={save} disabled={saving || !dirty}>
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          ) : null
        }
      />

      <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
        <div className="card h-fit p-2">
          {TABS.map((t) => {
            const Icon = t.icon
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-bold transition ${
                  tab === t.id ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-soft hover:text-navy'
                }`}
              >
                <Icon size={16} />
                {t.label}
              </button>
            )
          })}
        </div>

        <div className="card p-5 sm:p-6">
          {tab === 'general' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Site name" required>
                <input
                  className="input"
                  value={data.siteName}
                  onChange={(e) => update('siteName', e.target.value)}
                />
              </Field>
              <Field label="Tagline">
                <input
                  className="input"
                  value={data.tagline}
                  onChange={(e) => update('tagline', e.target.value)}
                />
              </Field>
              <Field label="Website URL" className="sm:col-span-2">
                <input
                  className="input"
                  value={data.siteUrl}
                  onChange={(e) => update('siteUrl', e.target.value)}
                />
              </Field>
              <div className="sm:col-span-2">
                <p className="eyebrow mb-3">Notifications</p>
                <div className="space-y-4 rounded-xl border border-line p-4">
                  <Toggle
                    checked={data.notifications.newLeadEmail}
                    onChange={(v) => update('notifications.newLeadEmail', v)}
                    label="Email me on new leads"
                    description="Send a notification when a contact form is submitted."
                  />
                  <Toggle
                    checked={data.notifications.weeklyReport}
                    onChange={(v) => update('notifications.weeklyReport', v)}
                    label="Weekly summary report"
                    description="Receive a weekly digest of leads and content activity."
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Contact email">
                <input
                  className="input"
                  type="email"
                  value={data.contactEmail}
                  onChange={(e) => update('contactEmail', e.target.value)}
                />
              </Field>
              <Field label="Contact phone">
                <input
                  className="input"
                  value={data.contactPhone}
                  onChange={(e) => update('contactPhone', e.target.value)}
                />
              </Field>
              <Field label="Address" className="sm:col-span-2">
                <textarea
                  className="input min-h-[80px] resize-y"
                  value={data.address}
                  onChange={(e) => update('address', e.target.value)}
                />
              </Field>
              <div className="sm:col-span-2">
                <p className="eyebrow mb-3">Social links</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {['facebook', 'instagram', 'linkedin', 'youtube'].map((key) => (
                    <Field key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
                      <input
                        className="input"
                        placeholder={`https://${key}.com/…`}
                        value={data.social[key]}
                        onChange={(e) => update(`social.${key}`, e.target.value)}
                      />
                    </Field>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'seo' && (
            <div className="grid gap-4">
              <Field label="Meta title" hint="Recommended: 50–60 characters">
                <input
                  className="input"
                  value={data.seo.metaTitle}
                  onChange={(e) => update('seo.metaTitle', e.target.value)}
                />
              </Field>
              <Field label="Meta description" hint="Recommended: 150–160 characters">
                <textarea
                  className="input min-h-[100px] resize-y"
                  value={data.seo.metaDescription}
                  onChange={(e) => update('seo.metaDescription', e.target.value)}
                />
              </Field>
              <div className="rounded-xl border border-line bg-soft p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">
                  Search preview
                </p>
                <p className="mt-2 text-base font-bold text-blue-700">{data.seo.metaTitle}</p>
                <p className="text-xs text-emerald-700">{data.siteUrl}</p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-muted">
                  {data.seo.metaDescription}
                </p>
              </div>
            </div>
          )}

          {tab === 'smtp' && (
            <div>
              <div className="mb-5 rounded-xl border border-dashed border-line bg-soft px-4 py-3 text-xs font-medium leading-relaxed text-muted">
                SMTP credentials are stored on the backend (Express) and used to send lead
                notifications. The password is never returned to the frontend — leave it blank to
                keep the existing one.
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="SMTP host">
                  <input
                    className="input"
                    placeholder="smtp.gmail.com"
                    value={data.smtp.host}
                    onChange={(e) => update('smtp.host', e.target.value)}
                  />
                </Field>
                <Field label="Port">
                  <input
                    className="input"
                    placeholder="587"
                    value={data.smtp.port}
                    onChange={(e) => update('smtp.port', e.target.value)}
                  />
                </Field>
                <Field label="Username">
                  <input
                    className="input"
                    placeholder="you@example.com"
                    value={data.smtp.user}
                    onChange={(e) => update('smtp.user', e.target.value)}
                  />
                </Field>
                <Field
                  label="Password"
                  hint={
                    data.smtp.passwordConfigured
                      ? 'A password is already configured. Leave blank to keep it.'
                      : 'Not configured yet.'
                  }
                >
                  <input
                    className="input"
                    type="password"
                    placeholder="••••••••"
                    value={data.smtp.password || ''}
                    onChange={(e) => update('smtp.password', e.target.value)}
                  />
                </Field>
                <Field label="From name">
                  <input
                    className="input"
                    value={data.smtp.fromName}
                    onChange={(e) => update('smtp.fromName', e.target.value)}
                  />
                </Field>
                <Field label="From email">
                  <input
                    className="input"
                    type="email"
                    value={data.smtp.fromEmail}
                    onChange={(e) => update('smtp.fromEmail', e.target.value)}
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Toggle
                    checked={data.smtp.secure}
                    onChange={(v) => update('smtp.secure', v)}
                    label="Use secure connection (SSL/TLS)"
                    description="Enable for port 465. Leave off for port 587 with STARTTLS."
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'security' && <SecurityTab />}
        </div>
      </div>
    </div>
  )
}

export function SecurityTab() {
  const toast = useToast()
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.currentPassword || !form.newPassword) {
      setError('Please fill in all fields.')
      return
    }
    if (form.newPassword.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (form.newPassword !== form.confirmPassword) {
      setError('New passwords do not match.')
      return
    }
    setSaving(true)
    try {
      await api.auth.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      })
      toast.success('Password updated')
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setError(err.message || 'Could not update password')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md">
      <p className="eyebrow mb-1">Account</p>
      <h2 className="mb-1 text-base font-extrabold text-navy">Change password</h2>
      <p className="mb-5 text-xs font-medium text-muted">
        Update the password used to sign in to the admin panel.
      </p>
      <div className="space-y-4">
        <Field label="Current password" required>
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            value={form.currentPassword}
            onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
          />
        </Field>
        <Field label="New password" required>
          <input
            className="input"
            type="password"
            autoComplete="new-password"
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
          />
        </Field>
        <Field label="Confirm new password" required>
          <input
            className="input"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          />
        </Field>
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-600">
            {error}
          </div>
        )}
        <button className="btn-primary" disabled={saving}>
          {saving && <Loader2 size={15} className="animate-spin" />}
          {saving ? 'Updating…' : 'Update password'}
        </button>
      </div>
    </form>
  )
}
