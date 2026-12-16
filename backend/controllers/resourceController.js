import { resources } from '../models/index.js'
import { pick, isValidId, uniqueSlug } from '../utils/helpers.js'

// Generic CRUD for services, case-studies, blog, pricing, faqs, testimonials, leads.
// Which role may call which method is decided in middleware/permissions.js.

export async function list(req, res) {
  const { Model, sort } = resources[req.params.resource]
  res.json({ items: await Model.find().sort(sort) })
}

export async function getOne(req, res) {
  const { Model } = resources[req.params.resource]
  const item = isValidId(req.params.id) ? await Model.findById(req.params.id) : null
  if (!item) return res.status(404).json({ message: 'Item not found' })
  res.json({ item })
}

export async function create(req, res) {
  const def = resources[req.params.resource]
  const { Model, slugFrom, fields, writable } = def
  const data = pick(req.body || {}, writable)
  if ('order' in fields && (data.order === undefined || data.order === '')) {
    data.order = (await Model.countDocuments()) + 1
  }
  if (slugFrom) data.slug = await uniqueSlug(Model, data.slug || data[slugFrom])
  res.status(201).json({ item: await Model.create(data) })
}

export async function update(req, res) {
  const { Model, slugFrom, writable } = resources[req.params.resource]
  const { id } = req.params
  const existing = isValidId(id) ? await Model.findById(id) : null
  if (!existing) return res.status(404).json({ message: 'Item not found' })

  const data = pick(req.body || {}, writable)
  if (slugFrom && 'slug' in data) {
    data.slug = await uniqueSlug(Model, data.slug || data[slugFrom] || existing[slugFrom], id)
  }
  existing.set(data)
  await existing.save()
  res.json({ item: existing })
}

export async function remove(req, res) {
  const { Model } = resources[req.params.resource]
  if (!isValidId(req.params.id)) return res.status(404).json({ message: 'Item not found' })
  const r = await Model.deleteOne({ _id: req.params.id })
  if (!r.deletedCount) return res.status(404).json({ message: 'Item not found' })
  res.json({ success: true })
}
