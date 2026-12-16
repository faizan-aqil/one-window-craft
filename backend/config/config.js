import 'dotenv/config'

const isProd = process.env.NODE_ENV === 'production'

export const config = {
  isProd,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || '',
  jwtSecret: process.env.JWT_SECRET || '',
  tokenTtl: '7d',
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  admin: {
    name: process.env.ADMIN_NAME || 'Owner',
    email: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || '',
  },
  mail: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    notifyTo: process.env.NOTIFY_EMAIL || '',
  },
  client: {
    name: process.env.CLIENT_NAME || 'Client',
    email: (process.env.CLIENT_EMAIL || '').trim().toLowerCase(),
    password: process.env.CLIENT_PASSWORD || '',
  },
}

export function assertConfig() {
  const problems = []
  if (!config.mongoUri) problems.push('MONGO_URI is missing')
  if (!config.jwtSecret) problems.push('JWT_SECRET is missing')
  if (config.jwtSecret && config.jwtSecret.length < 24) problems.push('JWT_SECRET should be at least 24 characters')
  if (problems.length) {
    console.error('\nConfiguration problem(s):\n - ' + problems.join('\n - '))
    console.error('\nCopy backend/.env.example to backend/.env and fill it in.\n')
    process.exit(1)
  }
}
