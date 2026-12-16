import bcrypt from 'bcryptjs'
import { User } from '../models/index.js'
import { isEmail, isValidId } from '../utils/helpers.js'

// Owner-only: manage the client logins.

export async function listClients(_req, res) {
  res.json({ items: await User.find({ role: 'client' }).sort({ createdAt: 1 }) })
}

export async function createClient(req, res) {
  const { name, email, password } = req.body || {}
  if (!isEmail(email)) return res.status(400).json({ message: 'A valid email is required' })
  if (String(password || '').length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters' })
  }
  const normalized = String(email).trim().toLowerCase()
  if (await User.exists({ email: normalized })) {
    return res.status(409).json({ message: 'A user with this email already exists' })
  }
  const user = await User.create({
    name: String(name || 'Client').trim() || 'Client',
    email: normalized,
    passwordHash: await bcrypt.hash(String(password), 10),
    role: 'client', // this endpoint can only ever create client logins
  })
  res.status(201).json({ item: user })
}

export async function updateClient(req, res) {
  if (!isValidId(req.params.id)) return res.status(404).json({ message: 'User not found' })
  const user = await User.findOne({ _id: req.params.id, role: 'client' })
  if (!user) return res.status(404).json({ message: 'User not found' })

  const { name, email, password, active } = req.body || {}
  if (name !== undefined) user.name = String(name).trim() || user.name
  if (email !== undefined) {
    if (!isEmail(email)) return res.status(400).json({ message: 'A valid email is required' })
    const next = String(email).trim().toLowerCase()
    if (next !== user.email && (await User.exists({ email: next }))) {
      return res.status(409).json({ message: 'A user with this email already exists' })
    }
    user.email = next
  }
  if (active !== undefined) user.active = Boolean(active)
  if (password) {
    if (String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' })
    }
    user.passwordHash = await bcrypt.hash(String(password), 10)
  }
  await user.save()
  res.json({ item: user })
}

export async function deleteClient(req, res) {
  if (!isValidId(req.params.id)) return res.status(404).json({ message: 'User not found' })
  const r = await User.deleteOne({ _id: req.params.id, role: 'client' })
  if (!r.deletedCount) return res.status(404).json({ message: 'User not found' })
  res.json({ success: true })
}
