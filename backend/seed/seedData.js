import bcrypt from 'bcryptjs'
import { config } from '../config/config.js'
import { Content, CONTENT_SECTIONS, User, resources, RESOURCE_NAMES } from '../models/index.js'
import { seedContent, seedResources } from './seedContent.js'
import { slugify } from '../utils/helpers.js'

async function ensureUser({ name, email, password }, role, report) {
  if (!email || !password) return
  if (password.length < 8) {
    report.push(`skipped ${role} ${email}: password must be at least 8 characters`)
    return
  }
  if (await User.findOne({ email })) return
  await User.create({ name, email, role, passwordHash: await bcrypt.hash(password, 10) })
  report.push(`created ${role} login: ${email}`)
}

/**
 * mode:
 *  - 'first-run' (server boot): fill the lists only if the database has no users yet
 *  - 'empty'     (npm run seed): fill every list that is empty
 *  - 'reset'     (npm run seed:reset): wipe content + lists, then fill everything
 */
export async function seedMissing(mode = 'first-run') {
  const report = []
  const firstRun = (await User.countDocuments()) === 0

  if (mode === 'reset') {
    await Content.deleteMany({})
    await Promise.all(RESOURCE_NAMES.map((n) => resources[n].Model.deleteMany({})))
    report.push('cleared existing content and lists')
  }

  // page content blocks: always fill what is missing (never overwrites your edits)
  for (const section of CONTENT_SECTIONS) {
    if (!(await Content.exists({ section }))) {
      await Content.create({ section, data: seedContent[section] })
      report.push(`added default "${section}" content`)
    }
  }

  if (mode === 'reset' || mode === 'empty' || firstRun) {
    for (const name of RESOURCE_NAMES) {
      const rows = seedResources[name] || []
      const { Model } = resources[name]
      if (!rows.length || (await Model.countDocuments()) > 0) continue
      await Model.insertMany(rows.map((r) => ({ ...r, ...(r.title && !r.slug ? { slug: slugify(r.title) } : {}) })))
      report.push(`added ${rows.length} default ${name}`)
    }
  }

  await ensureUser(config.admin, 'superadmin', report)
  await ensureUser(config.client, 'client', report)
  if (!(await User.exists({ role: 'superadmin' }))) {
    report.push('NO OWNER LOGIN EXISTS - set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env and restart')
  }
  return report
}
