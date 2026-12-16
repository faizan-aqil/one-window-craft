import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  slug: str(120),
  title: { ...str(200), required: true },
  platform: str(80),
  summary: str(1000),
  challenge: str(2000),
  solution: str(2000),
  result: str(2000),
  startingCapital: str(60),
  totalSales: str(60),
  timeframe: str(60),
  metricLabel: str(80),
  metricValue: str(80),
  order: ORDER,
  status: STATUS,
}

export const CaseStudy = mongoose.model('CaseStudy', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'case-studies',
  Model: CaseStudy,
  slugFrom: 'title',
  sort: { order: 1, createdAt: 1 },
  fields,
  writable: Object.keys(fields),
}
