import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  name: { ...str(100), required: true },
  role: str(120),
  quote: { ...longStr(1500), required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  order: ORDER,
  status: STATUS,
}

export const Testimonial = mongoose.model('Testimonial', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'testimonials',
  Model: Testimonial,
  slugFrom: null,
  sort: { order: 1, createdAt: 1 },
  fields,
  writable: Object.keys(fields),
}
