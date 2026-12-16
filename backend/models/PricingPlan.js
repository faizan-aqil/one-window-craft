import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  name: { ...str(80), required: true },
  tagline: str(200),
  price: { ...str(40), required: true },
  priceSuffix: str(40),
  features: list(),
  ctaLabel: str(60),
  ctaHref: str(200),
  recommended: { type: Boolean, default: false },
  order: ORDER,
  status: STATUS,
}

export const PricingPlan = mongoose.model('PricingPlan', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'pricing',
  Model: PricingPlan,
  slugFrom: null,
  sort: { order: 1, createdAt: 1 },
  fields,
  writable: Object.keys(fields),
}
