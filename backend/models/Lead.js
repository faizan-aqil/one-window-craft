import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  name: { ...str(120), required: true },
  email: { ...str(160), required: true },
  phone: str(60),
  plan: str(80),
  marketplace: str(80),
  service: str(160),
  budget: str(80),
  start: str(80),
  message: longStr(3000),
  status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
}

export const Lead = mongoose.model('Lead', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'leads',
  Model: Lead,
  slugFrom: null,
  sort: { createdAt: -1 },
  fields,
  writable: ['status'], // contact-form details can never be edited, only the status
}
