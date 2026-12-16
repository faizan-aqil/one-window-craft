import mongoose from 'mongoose'
import { config, assertConfig } from '../config/config.js'
import { seedMissing } from './seedData.js'

assertConfig()
const reset = process.argv.includes('--reset')

try {
  await mongoose.connect(config.mongoUri)
  const report = await seedMissing(reset ? 'reset' : 'empty')
  console.log(report.length ? report.map((l) => ` - ${l}`).join('\n') : 'Nothing to do - database already has everything.')
} catch (err) {
  console.error('Seed failed:', err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
