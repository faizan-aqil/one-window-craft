import mongoose from 'mongoose'

// one document per editable page block: home, about, how-it-works, settings, pages (headings)
export const CONTENT_SECTIONS = ['home', 'about', 'how-it-works', 'settings', 'pages']

const contentSchema = new mongoose.Schema(
  {
    section: { type: String, required: true, unique: true, enum: CONTENT_SECTIONS },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Content = mongoose.model('Content', contentSchema)
