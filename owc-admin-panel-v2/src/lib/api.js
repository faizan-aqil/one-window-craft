/**
 * API layer - the single place that talks to the Express + MongoDB backend.
 *
 *   POST   /api/auth/login            { email, password } -> { token, user }
 *   GET    /api/auth/me
 *   POST   /api/auth/change-password
 *   GET/PUT /api/content/:section     home | about | how-it-works | settings | pages   (owner only)
 *   GET/POST/PUT/DELETE /api/:resource[/:id]
 *        resources: services, case-studies, blog, pricing, faqs, testimonials, leads
 *        (client login: blog + pricing full CRUD, leads read-only)
 *   GET/POST/PUT/DELETE /api/users[/:id]   client logins            (owner only)
 *   POST   /api/upload                multipart/form-data (file) -> { url }
 *
 * The JWT is kept in localStorage and sent as "Authorization: Bearer <token>".
 * A 401 clears the session and sends the person back to the login screen.
 */

const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

const TOKEN_KEY = 'owc_admin_token'
const USER_KEY = 'owc_admin_user'

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },
  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
    } catch {
      return null
    }
  },
  setUser: (user) => localStorage.setItem(USER_KEY, JSON.stringify(user)),
}

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

async function request(path, { method = 'GET', body, headers = {}, isForm = false } = {}) {
  const token = tokenStore.get()
  const finalHeaders = { ...headers }
  if (token) finalHeaders.Authorization = `Bearer ${token}`
  if (!isForm && body !== undefined) finalHeaders['Content-Type'] = 'application/json'

  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: finalHeaders,
      body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (err) {
    throw new ApiError('Cannot reach the server. Check your connection or API URL.', 0)
  }

  if (res.status === 401) {
    tokenStore.clear()
    // the panel uses HashRouter, so the login screen lives at #/login
    if (!window.location.hash.startsWith('#/login')) {
      window.location.hash = '#/login'
    }
    throw new ApiError('Session expired. Please sign in again.', 401)
  }

  const contentType = res.headers.get('content-type') || ''
  const payload = contentType.includes('application/json') ? await res.json() : await res.text()

  if (!res.ok) {
    const message =
      (payload && payload.message) || (typeof payload === 'string' && payload) || 'Request failed'
    throw new ApiError(message, res.status, payload)
  }
  return payload
}

const realApi = {
  auth: {
    login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
    me: () => request('/auth/me'),
    logout: () => request('/auth/logout', { method: 'POST' }),
    changePassword: (payload) => request('/auth/change-password', { method: 'POST', body: payload }),
  },
  content: {
    get: (section) => request(`/content/${section}`),
    update: (section, data) => request(`/content/${section}`, { method: 'PUT', body: data }),
  },
  resource: (name) => ({
    list: (params = {}) => {
      const qs = new URLSearchParams(params).toString()
      return request(`/${name}${qs ? `?${qs}` : ''}`)
    },
    get: (id) => request(`/${name}/${id}`),
    create: (item) => request(`/${name}`, { method: 'POST', body: item }),
    update: (id, item) => request(`/${name}/${id}`, { method: 'PUT', body: item }),
    remove: (id) => request(`/${name}/${id}`, { method: 'DELETE' }),
  }),
  users: {
    list: () => request('/users'),
    create: (payload) => request('/users', { method: 'POST', body: payload }),
    update: (id, payload) => request(`/users/${id}`, { method: 'PUT', body: payload }),
    remove: (id) => request(`/users/${id}`, { method: 'DELETE' }),
  },
  upload: (file) => {
    const form = new FormData()
    form.append('file', file)
    return request('/upload', { method: 'POST', body: form, isForm: true })
  },
}

export const api = realApi
