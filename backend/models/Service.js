import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  slug: str(120),
  title: { ...str(160), required: true },
  category: str(120),
  shortDescription: str(500),
  description: longStr(5000),
  icon: str(40),
  price: str(60),
  features: list(),
  featured: { type: Boolean, default: false },
  order: ORDER,
  status: STATUS,
}

export const Service = mongoose.model('Service', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'services',
  Model: Service,
  slugFrom: 'title',
  sort: { order: 1, createdAt: 1 },
  fields,
  writable: Object.keys(fields),
}
