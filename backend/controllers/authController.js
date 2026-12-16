import bcrypt from 'bcryptjs'
import { User } from '../models/index.js'
import { publicUser, signToken } from '../middleware/auth.js'

// compared against when the email does not exist, so response time does not reveal which emails are valid
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10)

export async function login(req, res) {
  const email = String(req.body?.email || '').trim().toLowerCase()
  const password = String(req.body?.password || '')
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

  const user = await User.findOne({ email }).select('+passwordHash')
  const ok = await bcrypt.compare(password, user?.passwordHash || DUMMY_HASH)
  if (!user || !ok) return res.status(401).json({ message: 'Invalid email or password' })
  if (!user.active) return res.status(403).json({ message: 'This account has been disabled' })

  user.lastLoginAt = new Date()
  await user.save()
  res.json({ token: signToken(user), user: publicUser(user) })
}

export const me = (req, res) => res.json({ user: publicUser(req.user) })

export const logout = (_req, res) => res.json({ success: true })

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body || {}
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Current and new password are required' })
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ message: 'New password must be at least 8 characters' })
  }
  if (!(await bcrypt.compare(String(currentPassword), req.user.passwordHash))) {
    return res.status(400).json({ message: 'Current password is incorrect' })
  }
  req.user.passwordHash = await bcrypt.hash(String(newPassword), 10)
  await req.user.save()
  res.json({ success: true })
}
