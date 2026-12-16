import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { config, assertConfig } from './config/config.js'
import { connectDB } from './config/db.js'
import { UPLOAD_DIR } from './middleware/upload.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import contentRoutes from './routes/contentRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'
import publicRoutes from './routes/publicRoutes.js'
import resourceRoutes from './routes/resourceRoutes.js'
import { seedMissing } from './seed/seedData.js'

assertConfig()

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1) // correct visitor IPs for rate limiting behind Render / Railway / nginx
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) return cb(null, true)
      return cb(new Error(`Origin ${origin} is not allowed by CORS`))
    },
  }),
)
app.use(express.json({ limit: '2mb' }))
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }))

app.get('/api/health', (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }))

// order matters: specific routers first, the generic /:resource CRUD last
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/content', contentRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api', publicRoutes)
app.use('/api', resourceRoutes)

app.use('/api', notFound)
app.use(errorHandler)

async function start() {
  await connectDB()
  const report = await seedMissing()
  report.forEach((l) => console.log(`[setup] ${l}`))
  app.listen(config.port, () => console.log(`OWC backend listening on http://localhost:${config.port}`))
}

start().catch((err) => {
  console.error('Failed to start:', err.message)
  process.exit(1)
})
