export const STATUS = { type: String, enum: ['published', 'draft'], default: 'published' }
export const ORDER = { type: Number, default: 0 }
export const str = (max = 300) => ({ type: String, trim: true, maxlength: max, default: '' })
export const longStr = (max = 20000) => ({ type: String, maxlength: max, default: '' })
export const list = () => ({ type: [String], default: [] })

const clean = (_doc, ret) => {
  delete ret.__v
  return ret
}
export const schemaOptions = { timestamps: true, toJSON: { transform: clean }, toObject: { transform: clean } }
