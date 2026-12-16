/**
 * Who can do what.
 *  - superadmin (owner): everything
 *  - client: blog + pricing cards (full CRUD) and contact-form leads (view, change status, delete)
 * Contact-form leads are CREATED only by the public website form, never through the admin API.
 */
const CLIENT_PERMISSIONS = {
  blog: ['read', 'create', 'update', 'delete'],
  pricing: ['read', 'create', 'update', 'delete'],
  leads: ['read', 'update', 'delete'],
}

const METHOD_ACTION = { GET: 'read', POST: 'create', PUT: 'update', PATCH: 'update', DELETE: 'delete' }

export const isSuperAdmin = (user) => user?.role === 'superadmin'

export function canAccess(user, resource, method) {
  if (resource === 'leads' && method === 'POST') return false
  if (isSuperAdmin(user)) return true
  if (user?.role !== 'client') return false
  return (CLIENT_PERMISSIONS[resource] || []).includes(METHOD_ACTION[method])
}

export function superAdminOnly(req, res, next) {
  if (!isSuperAdmin(req.user)) return res.status(403).json({ message: 'Owner access required' })
  next()
}

export function resourceAccess(req, res, next) {
  if (canAccess(req.user, req.params.resource, req.method)) return next()
  return res.status(403).json({ message: 'You do not have access to this section' })
}
