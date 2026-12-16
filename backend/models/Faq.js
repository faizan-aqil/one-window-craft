import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  question: { ...str(300), required: true },
  answer: { ...longStr(4000), required: true },
  order: ORDER,
  status: STATUS,
}

export const Faq = mongoose.model('Faq', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'faqs',
  Model: Faq,
  slugFrom: null,
  sort: { order: 1, createdAt: 1 },
  fields,
  writable: Object.keys(fields),
}
