import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { wrap } from '../utils/helpers.js'
import * as c from '../controllers/publicController.js'

// No login needed: everything the public website uses.
const router = Router()

router.get('/public/site', wrap(c.getSite))
router.get('/public/settings', wrap(c.getSettings))
router.get('/public/home', wrap(c.getHome))
router.get('/public/services', wrap(c.getServices))
router.get('/public/case-studies', wrap(c.getCaseStudies))
router.get('/public/posts', wrap(c.getPosts))
router.get('/public/pages/:name', wrap(c.getPage))

const leadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many submissions. Please try again later.' },
})
router.post('/leads', leadLimiter, wrap(c.createLead))

export default router
