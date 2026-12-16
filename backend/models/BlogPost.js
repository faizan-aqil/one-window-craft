import mongoose from 'mongoose'
import { STATUS, ORDER, str, longStr, list, schemaOptions } from './helpers.js'

const fields = {
  slug: str(160),
  title: { ...str(200), required: true },
  category: str(80),
  excerpt: str(600),
  content: { ...longStr(60000), required: true },
  coverColor: str(200),
  author: str(100),
  readTime: str(40),
  publishedAt: str(40),
  status: { ...STATUS, default: 'draft' },
}

export const BlogPost = mongoose.model('BlogPost', new mongoose.Schema(fields, schemaOptions))

export default {
  resource: 'blog',
  Model: BlogPost,
  slugFrom: 'title',
  sort: { publishedAt: -1, createdAt: -1 },
  fields,
  writable: Object.keys(fields),
}
