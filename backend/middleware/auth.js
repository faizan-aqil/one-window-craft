import jwt from 'jsonwebtoken'
import { config } from '../config/config.js'
import { User } from '../models/index.js'

export function signToken(user) {
  return jwt.sign({ sub: String(user._id), role: user.role }, config.jwtSecret, { expiresIn: config.tokenTtl })
}

export const publicUser = (u) => ({
  _id: String(u._id),
  name: u.name,
  email: u.email,
  role: u.role,
  active: u.active,
})

// Verifies the JWT and loads the user from the database on every request,
// so a disabled/deleted client login stops working immediately.
export async function authRequired(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return res.status(401).json({ message: 'Not authenticated' })
    const payload = jwt.verify(token, config.jwtSecret)
    const user = await User.findById(payload.sub).select('+passwordHash')
    if (!user || !user.active) {
      return res.status(401).json({ message: 'Session expired. Please sign in again.' })
    }
    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: 'Session expired. Please sign in again.' })
  }
}
