export const notFound = (_req, res) => res.status(404).json({ message: 'Not found' })

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err?.name === 'ValidationError') {
    const message = Object.values(err.errors || {})[0]?.message || 'Invalid data'
    return res.status(400).json({ message })
  }
  if (err?.name === 'CastError') return res.status(400).json({ message: 'Invalid value' })
  if (err?.code === 11000) return res.status(409).json({ message: 'That value already exists' })
  if (err?.name === 'MulterError' || /Only JPG/.test(err?.message || '')) {
    return res.status(400).json({ message: err.message })
  }
  if (/not allowed by CORS/.test(err?.message || '')) return res.status(403).json({ message: err.message })
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON body' })
  console.error(err)
  res.status(500).json({ message: 'Something went wrong on the server' })
}
