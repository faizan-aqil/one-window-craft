import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Loader2, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/'

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please enter your email and password.')
      return
    }
    setLoading(true)
    try {
      await login(form)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(ellipse at 80% 20%, rgba(255,121,0,0.35), transparent 45%), radial-gradient(ellipse at 10% 90%, rgba(80,140,255,0.35), transparent 50%)',
          }}
        />
        <div className="relative flex items-center gap-3">
          <span className="rounded-2xl bg-white p-2 shadow-brand">
            <Logo className="h-12" />
          </span>
          <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-brand">
            Admin Panel
          </p>
        </div>

        <div className="relative max-w-md">
          <p className="eyebrow mb-3">Admin Panel</p>
          <h1 className="text-[42px] font-extrabold leading-[1.08] tracking-[-0.03em]">
            Manage your website content in one place.
          </h1>
          <p className="mt-4 text-[15px] font-medium leading-relaxed text-white/70">
            Update services, case studies, blog posts, pricing, FAQs and leads — everything the
            website shows, ready for your MERN backend.
          </p>
        </div>

        <div className="relative flex items-center gap-2 text-xs font-bold text-white/60">
          <ShieldCheck size={16} className="text-brand" />
          JWT-ready authentication · REST API structure
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-soft px-5 py-12">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 lg:hidden">
            <Logo className="h-12" />
            <p className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[1.5px] text-brand">
              Admin Panel
            </p>
          </div>

          <div className="card p-7">
            <p className="eyebrow mb-1.5">Welcome back</p>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-navy">Sign in to admin</h2>
            <p className="mt-1.5 text-sm font-medium text-muted">
              Enter your admin credentials to continue.
            </p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="label" htmlFor="email">
                  Email address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="input pl-10"
                    placeholder="admin@onewindowcraft.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60" />
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    className="input pl-10"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-600">
                  {error}
                </div>
              )}

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                {loading ? 'Signing in…' : 'Sign in'}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>
          </div>

          <p className="mt-5 text-center text-[11px] font-medium text-muted">
            Protected area · One Window Craft Admin
          </p>
        </div>
      </div>
    </div>
  )
}
