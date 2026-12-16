import { Content, CONTENT_SECTIONS } from '../models/index.js'

const isPlainObject = (v) => v && typeof v === 'object' && !Array.isArray(v)

export async function getSection(req, res) {
  const { section } = req.params
  if (!CONTENT_SECTIONS.includes(section)) return res.status(404).json({ message: 'Unknown content section' })
  const doc = await Content.findOne({ section })
  if (!doc) return res.status(404).json({ message: 'Content not found. Run: npm run seed' })
  res.json({ data: doc.data })
}

export async function updateSection(req, res) {
  const { section } = req.params
  if (!CONTENT_SECTIONS.includes(section)) return res.status(404).json({ message: 'Unknown content section' })
  const data = req.body
  if (!isPlainObject(data)) return res.status(400).json({ message: 'Invalid content payload' })
  // the SMTP password is never stored in the content document (mail is configured in backend/.env)
  if (section === 'settings' && isPlainObject(data.smtp)) delete data.smtp.password

  const doc = await Content.findOneAndUpdate(
    { section },
    { $set: { data } },
    { new: true, upsert: true, runValidators: true },
  )
  res.json({ data: doc.data })
}
